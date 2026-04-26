---
name: lions-premium-interactions
description: Implementa microinterações de alto nível como Botões Beam (com borda animada e shimmer), Efeito 3D Tilt em cartões e Flashlight hover. Use para dar vida e sensação tátil premium aos componentes da interface.
---

# Lions Premium Interactions

Esta skill descreve como implementar as interações táteis que definem o "Premium Feel" do projeto.

## 1. Botão Beam & Shimmer
Botões principais devem possuir o feixe de luz rotativo e o brilho interno.
- **HTML:** Requer containers internos para `.btn-beam-border` e `.btn-shimmer-bg`.
- **CSS:** Utiliza `conic-gradient` e animações customizadas de `spin` e `shimmer`.

## 2. 3D Tilt Card (Parallax)
Efeito de profundidade que reage à inclinação do mouse.
- **Physics:** `transform: perspective(1000px) rotateX(var(--rotateX)) rotateY(var(--rotateY))`.
- **JS Required:** Listener de `mousemove` calculando a distância relativa ao centro do elemento.

## 3. Flashlight Reveal
Iluminação local que segue o cursor.
- **Implementação:** Gradiente radial animado via variáveis CSS `--mouse-x` e `--mouse-y`.
- **Uso:** Ideal para cards de serviços e seções de destaque para manter o foco visual do usuário.

## 4. Dynamic Glass Header
A Navbar deve iniciar invisível (background `transparent`), mesclando-se com a imersão do Hero.
- **Implementação:** Via JS, escute o `window.scrollY`. Ao passar de um limiar (ex: 50px), adicione a classe `.scrolled` que trará o aspecto fosco (`bg-slate-900/85 backdrop-blur-xl`).
- **Mobile:** Substitua menus extensos horizontalmente por um Hamburger Button nativo. O contêiner de itens deve alternar `hidden`.

## 5. Cinematic Video Backgrounds & Vignette
- **Blur Vignette:** Sobreponha vídeos de background com uma máscara de desfoque para guiar a atenção ao centro. Use `backdrop-blur-[10px]` e um `mask-image: radial-gradient(ellipse at center, transparent 35%, black 100%)`.
- **Responsive Video Framing (Mobile-First):** Vídeos landscape esticados (`object-cover`) podem cortar fatias erradas da imagem na vertical. Use propriedades precisas como `object-[70%_center] lg:object-center` para reenquadrar o foco (ex: no olho do paciente) especificamente em resoluções menores.

## 6. Regras de Ouro
- Mantenha transições suaves (`cubic-bezier`).
- Centralize os agrupamentos Mobile-First (ex: use `w-max mx-auto` para centralizar blocos `flex-col` alinhados à esquerda).
- Respeite `prefers-reduced-motion` para acessibilidade médica.

## 7. Seamless Section Transitions (Hero to Content)
Transições secas ou linhas divisórias de 1px entre o Hero Video e a segunda dobra quebram a imersão. Para criar a ilusão de que o vídeo "derrete" para o conteúdo:
1. O gradiente principal que cobre o vídeo deve terminar na cor sólida idêntica à do fundo da próxima dobra (ex: `to-[#020617]`).
2. Adicione uma máscara local no rodapé do container do vídeo: `<div class="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#020617] to-transparent pointer-events-none z-10"></div>`.
3. Remova bordas ou paddings que furem essa interseção.

## 8. Conflitos de Renderização (Text-Reveal vs CSS Clip-Text)
- **O Problema:** Aplicar simultaneamente a classe `text-transparent bg-clip-text` com classes de animação JS baseadas em GSAP/IntersectionObserver (como `text-reveal-up`) causa o sumiço completo do elemento no DOM renderizado.
- **Solução:** Não declare gradientes recortados na tag principal da animação. Mantenha a tag wrapper com `text-white`, e aplique o recorte de gradiente apenas em uma tag `<span>` interna.

## 9. Premium Background Glows (Atmospherics)
- Em seções Dark Mode, evite o aspecto de "vazio profundo". Utilize orbs de luz atmosférica em absolute no fundo (`z-0`).
- **Padrão:** `<div class="absolute top-[X] left-[Y] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>`
