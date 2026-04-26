---
name: lions-brand-guidelines
description: Aplica a identidade visual premium do Hospital Lions, incluindo tipografia (Plus Jakarta Sans, Inter, Space Mono), paleta de cores (Lions Blue, Medical Green) e fundamentos de Glassmorphism. Use em todas as criações de UI para garantir consistência institucional.
---

# Lions Brand Guidelines

Esta skill define as regras fundamentais de design para o projeto Hospital de Olhos Lions.

## 1. Tipografia (Escala Modular)
- **Títulos (H1-H3):** `Plus Jakarta Sans`. Propriedades: `font-bold`, `tracking-tighter`.
- **Corpo de Texto:** `Inter`. Propriedades: `font-light` ou `font-regular`, `leading-relaxed`.
- **Labels e Dados Técnicos:** `Space Mono`. Propriedades: `uppercase`, `tracking-widest`, `text-xs`.

## 2. Paleta de Cores (Tailwind CSS)
- **Primary (Azul Lions):** `brand-500` (#0ea5e9). Utilizado em CTAs principais e luzes de destaque.
- **Secondary (Verde Médico):** `medical-primary` (#10b981). Utilizado para saúde, sucesso e interações magnéticas.
- **Backgrounds:** Predominantemente Dark Mode Premium (`slate-950`).

## 3. Superfícies Glassmorphism
Para painéis e modais, use:
- `bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-2xl`.

## 4. Checklist de Aplicação
- [ ] O arquivo importa as fontes via Google Fonts?
- [ ] O `tailwind.config` contém as extensões de cores do Lions?
- [ ] O layout respeita o contraste para acessibilidade médica?
