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
- **Alinhamento Mobile-First:** Use `text-center` para títulos e parágrafos em resoluções `sm`, transicionando para `text-left` em `md` se houver composição em colunas. Para blocos centralizados de largura variável, utilize `w-max mx-auto`.

## 2. Paleta de Cores (Tailwind CSS)
- **Primary (Azul Lions):** `brand-500` (#0ea5e9). Utilizado em CTAs principais e luzes de destaque.
- **Secondary (Verde Médico):** `medical-primary` (#10b981). Utilizado para saúde, sucesso e interações magnéticas.
- **Backgrounds:** Predominantemente Dark Mode Premium (`slate-950`).

## 3. Superfícies Glassmorphism
Para painéis e modais, use:
- `bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-2xl`.

## 4. Legibilidade Avançada (Video Backgrounds)
- **Sombra em Texto Forte:** Para textos sobre vídeos/imagens vibrantes, utilize a classe customizada `.text-shadow-hard` (`text-shadow: 0px 2px 10px rgba(0,0,0,0.8), 0px 4px 20px rgba(0,0,0,0.5)`).
- **Text Reveal (Correção de Corte):** Ao animar a entrada de textos (`overflow: hidden`), lembre-se de adicionar `padding-bottom: 0.15em` e compensar com `margin-bottom: -0.15em` no container para evitar que letras descendentes como "p", "g", "j" sejam decapitadas na linha de base.
- **Formatação de Endereços:** No rodapé, prefira o formato linear e limpo: "Rua [Nome], [Nº] - [Bairro] - [Cidade], [UF]". Evite o uso de CEPs em blocos de contato rápido se o objetivo for simplificação visual.
- **Logomarcas Institucionais:** No rodapé, o logo (`logo_central.gif`) deve ser acompanhado pelo nome em `font-bold` e a descrição "DISTRITO LD-9" em `font-mono tracking-widest`.
- **Espaçamento entre Dobras:** Padronize margens de respiro entre seções principais usando `mb-20` (mobile) a `mb-32` (desktop) para garantir que cada bloco de conteúdo tenha autonomia visual.

## 5. Checklist de Aplicação
- [ ] O arquivo importa as fontes via Google Fonts?
- [ ] O `tailwind.config` contém as extensões de cores do Lions?
- [ ] O layout respeita o contraste para acessibilidade médica?
