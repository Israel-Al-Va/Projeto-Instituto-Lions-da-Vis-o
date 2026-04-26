---
name: lions-constellation-network
description: Gerencia a implementação do efeito de fundo 'Constellation Network' usando HTML Canvas e Vanilla JS. Os pontos se conectam dinamicamente entre si e com o cursor do mouse. Use para seções Hero e fundos imersivos de grande impacto.
---

# Lions Constellation Network

Instruções para o efeito de rede de conexões geométricas.

## 1. Arquitetura Técnica
- **Engine:** HTML5 Canvas API + `requestAnimationFrame`.
- **Estilo:** Partículas pequenas azuis (#0ea5e9) com conexões semitransparentes.
- **Interação:** O mouse age como um nó verde (#10b981) que atrai e conecta partículas próximas (raio de 200px).

## 2. Implementação Passo-a-Passo
1. Insira o `<canvas id="constellation-canvas" class="fixed inset-0 pointer-events-none z-0"></canvas>`.
2. Inicialize a classe `Particle` com propriedades de velocidade e posição.
3. No loop de animação, calcule as distâncias e desenhe as linhas (`strokeText`).
4. Garanta o `resize` do canvas para evitar distorções em diferentes resoluções.

## 3. Performance
- Limite a densidade de partículas com base na área da tela (`width * height / divisor`).
- Use `unobserve` ou pause o loop se a aba não estiver visível (Page Visibility API).
