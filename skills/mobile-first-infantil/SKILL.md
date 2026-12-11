---
name: Mobile First Infantil
description: Diretrizes de design mobile first com visual infantil para as páginas e materiais do EAD Docente. Use ao criar ou revisar interfaces, páginas de boas-vindas, jogos e materiais didáticos voltados a docentes da Educação Infantil.
---

# Mobile First Infantil

Diretrizes deste projeto para criar interfaces **mobile first**, acolhedoras e com
visual infantil, sem perder legibilidade e acessibilidade. A inspiração principal é
a skill `frontend-design` (anthropics/skills): identidade visual intencional, nada de
aparência de template genérico.

## Contexto do projeto

- Público: docentes em formação continuada, com foco em Educação Infantil.
- Tom: acolhedor, curioso, lúdico e respeitoso. Não infantilizar o professor.
- Formato: páginas HTML autocontidas ou sites estáticos simples (GitHub Pages).
- Os HTMLs das atividades não devem ter o conteúdo alterado; a página inicial é o
  ponto de entrada para elas.

## Antes de codar

Responda em uma frase: qual é a **única coisa memorável** desta página? Gaste o
ousado em um lugar só (por exemplo, uma ilustração animada) e mantenha o resto
quieto e disciplinado.

## Mobile first de verdade

1. Escreva o CSS base para telas estreitas (320–480px). Use `min-width` para ampliar.
2. Nunca dependa de `hover` para nada essencial. Todo toque precisa funcionar.
3. Alvos de toque com pelo menos 44×44px e espaçamento confortável entre eles.
4. Tipografia fluida com `clamp()`; linha de texto com no máximo ~65 caracteres.
5. Teste mentalmente em 320px, 390px, 768px, 1024px e 1440px.
6. Não use scroll horizontal. `max-width: 100%` em mídias e `min-width: 0` em grids.
7. Layouts com `grid`/`flex` e `gap`; evite posicionamento absoluto para conteúdo.
8. Prefira `svh`/`dvh` quando fizer sentido e mantenha a página utilizável sem JS.

## Identidade visual infantil

- **Paleta**: creme quente, verde profundo, menta, amarelo-sol, coral e azul-céu.
  Use 4–6 cores nomeadas em custom properties. Contraste mínimo 4.5:1 no texto.
- **Tipografia**: uma família redonda e amigável para títulos (ex.: Baloo 2) e uma
  sans legível para o corpo (ex.: Nunito), com fallbacks de sistema.
- **Formas**: cantos generosos, bordas suaves, "adesivos", arcos, nuvens e estrelas.
  Evite excesso de cards idênticos com a mesma sombra cinza.
- **Ilustração**: SVG inline ou CSS. Prefira uma cena autoral (balão, casinhas,
  trilha) a um amontoado de emojis.
- **Cor**: use cor para hierarquia e afeto, não como confete aleatório.

## Movimento

- Um momento orquestrado de entrada vale mais que animação espalhada.
- Animações ambientes lentas e sutis: flutuar, balançar, piscar.
- Reaja ao toque/clique com feedback imediato (elevar, pressionar, brilhar).
- Respeite `prefers-reduced-motion: reduce` desligando animações e transições.
- Nada que bloqueie leitura, cause enjoo ou atrase a navegação.

## Acessibilidade

- Um `<h1>` por página e hierarquia de títulos coerente.
- Foco visível (`:focus-visible`) com contraste, inclusive em links que parecem cards.
- Decoração com `aria-hidden="true"`; links e botões com nomes claros.
- Skip link quando houver navegação repetida.
- Contraste conferido também nos estados `hover`, `focus` e `active`.
- Conteúdo compreensível sem animação e sem JavaScript.

## Estrutura recomendada

```text
index.html          # entrada do curso
styles.css          # estilos (mobile first)
script.js           # melhorias progressivas
skills/             # diretrizes do projeto
*.html              # atividades (não alterar o conteúdo)
```

## Checklist antes de entregar

- [ ] Abre e funciona em 320px sem scroll horizontal.
- [ ] Toda ação funciona por toque e por teclado.
- [ ] Texto com contraste suficiente e tamanho confortável.
- [ ] `prefers-reduced-motion` respeitado.
- [ ] Nenhum link quebrado para as atividades.
- [ ] Visual com identidade própria, não um template genérico.
- [ ] Conteúdo das atividades originais intacto.
