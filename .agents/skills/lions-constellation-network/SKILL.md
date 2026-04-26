---
name: lions-constellation-network
description: Gerencia a implementação do efeito de fundo 'Constellation Network' usando HTML Canvas e Vanilla JS. Os pontos se conectam dinamicamente entre si e com o cursor do mouse. Use para seções Hero e fundos imersivos de grande impacto.
---

# Lions Constellation Network

Instruções para o efeito de rede de conexões geométricas.

## 1. Arquitetura Técnica
- **Engine:** HTML5 Canvas API + `requestAnimationFrame`.
- **Estilo:** Partículas pequenas azuis (#0ea5e9) com conexões semitransparentes.
- **Interação:** O mouse age como um nó verde (#10b981) que atrai e conecta partículas próximas (raio ideal de 250px). **Atenção:** A constante de atração gravitacional (`particles[i].x -= dx * 0.003`) deve ser baixíssima (ex: 0.003) para criar uma atração magnética sutil, elegante e não intrusiva.

## 2. Implementação Passo-a-Passo
1. Insira o `<canvas id="constellation-canvas" class="fixed top-0 left-0 w-full h-full pointer-events-none z-0"></canvas>`. Para que o efeito englobe todo o scroll da página, mantenha o `position: fixed` e atrele o redimensionamento do canvas a `window.innerWidth` e `window.innerHeight`.
2. As seções (dobras) seguintes que desejam mostrar a malha de estrelas ao fundo devem utilizar `bg-transparent` para exibir o canvas posicionado sobre a cor base do `<body>`.
3. Inicialize a classe `Particle` com propriedades de velocidade e posição.
4. No loop de animação, calcule as distâncias e desenhe as linhas (`strokeText`).
5. Garanta o `resize` contínuo do canvas para evitar distorções.

## 3. Performance e Estética Visual
- Limite a densidade de partículas com base na área da tela (`width * height / divisor`).
- Use `unobserve` ou pause o loop se a aba não estiver visível (Page Visibility API).
- **Integração com Backgrounds:** Ao usar vídeos ou fundos vibrantes, posicione o Canvas acima do vídeo, mas adicione um gradient overlay sutil (ex: `bg-gradient-to-b from-slate-950/60 via-slate-900/10 to-slate-950/80`) entre o vídeo e o Canvas para garantir contraste perfeito sem apagar a vivacidade das cores.
