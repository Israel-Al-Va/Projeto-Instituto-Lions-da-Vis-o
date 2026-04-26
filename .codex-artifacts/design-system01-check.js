const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1
  });
  const errors = [];

  page.on("console", (msg) => {
    if (["error", "warning"].includes(msg.type())) {
      errors.push({ type: msg.type(), text: msg.text() });
    }
  });
  page.on("pageerror", (err) => errors.push({ type: "pageerror", text: err.message }));

  const file = path
    .resolve("templates/ai-digital-systems-47.aura.build/design-system01.html")
    .replace(/\\/g, "/");
  await page.goto(`file:///${file}`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1200);

  const data = await page.evaluate(() => ({
    title: document.title,
    hero: document.querySelector("#ds-hero")?.className || null,
    nav: Array.from(document.querySelectorAll('header a[href^="#ds-"]')).map((a) =>
      a.getAttribute("href")
    ),
    sections: Array.from(document.querySelectorAll('section[id^="ds-"]')).map((s) => s.id),
    heroText: document.querySelector('[data-i18n="hero.headline"]')?.textContent?.trim(),
    typographyRows: document.querySelectorAll("#ds-typography .divide-y > div").length
  }));

  await page.screenshot({
    path: ".codex-artifacts/design-system01-hero.png",
    fullPage: false
  });
  console.log(
    JSON.stringify(
      { data, errors, screenshot: ".codex-artifacts/design-system01-hero.png" },
      null,
      2
    )
  );
  await browser.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
