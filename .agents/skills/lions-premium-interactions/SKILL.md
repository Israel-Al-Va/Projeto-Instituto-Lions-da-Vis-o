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

## 6. Seamless Section Transitions (Global Fluidity)
- Transições secas (mudanças rígidas de cor de background) ou linhas divisórias/SVGs quebram a imersão. Para criar a ilusão de um site "infinito" e contínuo:
1. O corpo (`body` ou a `main`) deve deter o background base escuro (ex: `bg-slate-950`) e as texturas como o Constellation Network.
2. **Todas as Dobras (Sections):** Devem possuir `bg-transparent`.
3. O peso visual e a separação de conteúdo ocorrem através de "Premium Background Glows" (atmosferas flutuantes) espalhadas estrategicamente atrás dos elementos, e não por quebras horizontais na tela.

## 7. Conflitos de Renderização (Text-Reveal vs CSS Clip-Text)
- **O Problema:** Aplicar simultaneamente a classe `text-transparent bg-clip-text` com classes de animação JS baseadas em GSAP/IntersectionObserver (como `text-reveal-up`) causa o sumiço completo do elemento no DOM renderizado.
- **Solução:** Não declare gradientes recortados na tag principal da animação. Mantenha a tag wrapper com `text-white`, e aplique o recorte de gradiente apenas em uma tag `<span>` interna.

## 8. Premium Background Glows (Atmospherics)
- Em seções Dark Mode, evite o aspecto de "vazio profundo". Utilize orbs de luz atmosférica em absolute no fundo (`z-0`).
- **Padrão:** `<div class="absolute top-[X] left-[Y] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>`

## 9. Conflitos de Tailwind: Hover vs Background Gradient
- **O Problema:** Quando um card possui `bg-gradient-to-br` (que gera um `background-image` no CSS puro), tentar alterar a cor de fundo no hover com `group-hover:bg-white` (que altera o `background-color`) falhará visualmente. O gradiente continuará sobrepondo a cor, mas outras classes (como a cor do ícone/texto) mudarão, gerando invisibilidade/baixo contraste.
- **Solução:** Nunca misture `bg-color` com `bg-gradient`. Se o estado original é gradiente, a transição no hover **deve** manipular as stops do gradiente: `group-hover:from-white group-hover:to-slate-200`.

## 10. Lazy Load Facade (YouTube IFrame Anti-Error 153)
- **O Problema:** Inserir `<iframe>` brutos do YouTube, mesmo usando bibliotecas wrapper (como Plyr.js), frequentemente resulta no **Erro 153** (bloqueio do servidor do Google por direitos ou por origem local de arquivos html). Além de pesarem o carregamento inicial.
- **Solução (Awwwards Standard):** Não use `<iframe>`. Reconstrua o player através de uma fachada estonteante `<a>` (Lazy Load Facade):
1. Use um container `aspect-video rounded-[...]` englobando uma tag `<img>`.
2. Pegue a capa oficial e garantida do vídeo no YouTube via `https://i.ytimg.com/vi/[VIDEO_ID]/hqdefault.jpg` (Não use `maxresdefault.jpg` como fallback inicial, pois pode retornar 404 e tela cinza se a resolução não existir).
3. Envolva em um `<a target="_blank">` para o vídeo nativo. Adicione Overlay Vignette interativo e um Botão de Play "Glass" que cresce e pulsa no hover. Isso garante performance brutal e zero erros.

## 11. Institutional Stability vs. Motion Clutter
- **O Aprendizado:** Embora o efeito de loop infinito (`logo-slider`) seja tecnicamente impressionante, ele pode causar poluição visual e sensação de instabilidade em rodapés institucionais que exigem clareza e autoridade.
- **Diretriz:** Em seções finais de contato (Dobra 5), priorize o layout estático e limpo. Remova sliders de logos se o objetivo for focar na facilidade de leitura do endereço e links de navegação. "Premium" significa saber quando parar a animação para dar peso à informação.

## 12. Regras de Ouro (Revisadas)
- Mantenha transições suaves (`cubic-bezier`).
- Centralize os agrupamentos Mobile-First (ex: use `w-max mx-auto` para centralizar blocos `flex-col` alinhados à esquerda).
- Respeite `prefers-reduced-motion` para acessibilidade médica.
- **Mobile Readability:** Em dispositivos móveis, aumente o `z-index` e as sombras de texto se os elementos flutuarem sobre vídeos, garantindo que o brilho do ambiente não ofusque a leitura.
