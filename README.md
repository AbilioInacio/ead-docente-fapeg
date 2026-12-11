# EAD Docente

Sites e materiais disponibilizados para os alunos do curso de formação docente,
com foco na Educação Infantil.

## Como usar

Abra o arquivo `index.html` no navegador. A página inicial apresenta as atividades
e leva para cada material. Tudo funciona sem instalação e pode ser publicado em
qualquer hospedagem estática, como o Netlify.

## Estrutura

```text
index.html                          # página inicial com os botões das atividades
styles.css                          # estilos mobile first / visual infantil
script.js                           # saudação, revelações e melhorias progressivas
ADE_em_Acao_Pratica_Educativa.html  # atividade 1 (conteúdo original)
Jogo_Trilha_do_Cuidar_vf.html       # atividade 2 (conteúdo original)
Parecer_Medicamentos_Escola.html    # parecer sobre medicamentos na escola
assets/og-image.jpg                 # miniatura de compartilhamento da home
assets/og-parecer-medicamentos.jpg  # miniatura do parecer (1200×630)
skills/mobile-first-infantil/SKILL.md
                                    # diretrizes de design do projeto
opencode.json                       # registra a pasta skills no OpenCode
```

## Compartilhamento

As metatags Open Graph em `index.html` apontam para:
`https://ead-docente-ifgoiano.netlify.app/`

Se o site for publicado em outro endereço, atualize as tags `og:url`, `og:image`
e `twitter:image`. O WhatsApp guarda a prévia em cache; ao trocar a imagem,
altere o nome do arquivo (por exemplo, `og-image-v2.jpg`) para forçar a atualização.

## Atividades

- **ADE em Ação — Desafios da Prática Educativa**: 10 desafios e 2 brindes sobre
  observação, inclusão, cuidado e planejamento.
- **Trilha do Cuidar**: 10 missões e 30 estrelas sobre escuta, cuidado e autonomia.
- **Medicamentos na escola**: parecer técnico da Profa. Damares sobre legislação,
  orientações da Sociedade Brasileira de Pediatria e procedimentos de cuidado.

Os arquivos das atividades são mantidos exatamente como foram entregues.

## Créditos

Materiais do Prof. Greiton Toledo de Azevedo · Parecer da Profa. Damares · EAD Docente · IF Goiano.
