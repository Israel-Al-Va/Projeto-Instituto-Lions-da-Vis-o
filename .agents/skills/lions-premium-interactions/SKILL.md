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

## 4. Regras de Ouro
- Mantenha transições suaves (`cubic-bezier`).
- Respeite `prefers-reduced-motion` para acessibilidade.
