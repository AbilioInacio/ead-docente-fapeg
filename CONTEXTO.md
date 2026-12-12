# Contexto do projeto — EAD Docente

## Visão geral

O EAD Docente é um site estático de apoio à formação de professores, com foco na
Educação Infantil. Reúne atividades interativas e um parecer técnico sobre
medicamentos na escola.

## Público e tom

O conteúdo é voltado a professores, coordenadores pedagógicos e gestores da
Educação Infantil. A comunicação é acolhedora, clara e lúdica, sem infantilizar o
professor.

## Endereço público

https://ead-docente-ifgoiano.netlify.app/

A publicação é atualizada automaticamente a cada push na branch principal.

## Páginas

- `index.html` — página inicial com os cartões de acesso ao conteúdo.
- `ADE_em_Acao_Pratica_Educativa.html` — atividade original sobre desafios da
  prática educativa.
- `Jogo_Trilha_do_Cuidar_vf.html` — atividade original sobre cuidado e convivência.
- `Parecer_Medicamentos_Escola.html` — parecer técnico sobre medicamentos na
  escola, com modelo de ficha de medicação.

Os HTMLs originais das atividades são mantidos como foram entregues.

## Estrutura

```text
index.html
styles.css
script.js
ADE_em_Acao_Pratica_Educativa.html
Jogo_Trilha_do_Cuidar_vf.html
Parecer_Medicamentos_Escola.html
README.md
CONTEXTO.md
INSTRUCOES.md
opencode.json
assets/
├── og-image.jpg
├── og-parecer-medicamentos.jpg
└── screenshots/
    ├── home-desktop.jpg
    ├── home-mobile.jpg
    └── parecer-desktop.jpg
skills/
└── mobile-first-infantil/
    └── SKILL.md
```

## Identidade visual

O projeto usa a skill `skills/mobile-first-infantil/SKILL.md` como referência de
design. A base visual combina creme, verde profundo, menta, amarelo-sol, coral e
azul-céu, com títulos em Baloo 2 e corpo em Nunito.

## Compartilhamento

As páginas principais têm metatags Open Graph e Twitter Card com imagens
1200×630. O WhatsApp costuma manter a prévia em cache; ao trocar uma imagem,
altere o nome do arquivo ou use uma versão nova para forçar a atualização.

## Documentação

- [README](README.md)
- [Instruções do projeto](INSTRUCOES.md)
- [Skill Mobile First Infantil](skills/mobile-first-infantil/SKILL.md)
