# Instruções do projeto — EAD Docente

Estas instruções valem para qualquer alteração neste repositório.

## 1. Plano antes de alterar

Sempre apresente um plano antes de criar, alterar ou remover qualquer arquivo.
Aguarde a aprovação antes de executar.

## 2. Conteúdo original

Não altere o conteúdo dos HTMLs originais das atividades:

- `ADE_em_Acao_Pratica_Educativa.html`
- `Jogo_Trilha_do_Cuidar_vf.html`

Eles podem ser apenas referenciados ou renomeados quando solicitado, sem mudança
de conteúdo.

## 3. Design e mobile first

- Use a skill `skills/mobile-first-infantil/SKILL.md` para novas interfaces.
- Comece pelo layout estreito e amplie com `min-width`.
- Garanta alvos de toque confortáveis, foco visível, contraste adequado e suporte
  a `prefers-reduced-motion`.
- Evite scroll horizontal e conteúdo dependente de `hover`.

## 4. Novas páginas e botão de compartilhar

Toda nova página deve ter um botão de compartilhamento flutuante no canto
inferior direito da tela.

O botão deve:

- ter ícone e rótulo acessível, como “Compartilhar esta página”;
- usar `navigator.share` quando disponível;
- ter fallback para copiar o link e mostrar o aviso “Link copiado”;
- ter fallback final para abrir o WhatsApp com o link da página;
- respeitar a área segura do celular;
- não cobrir conteúdo importante e funcionar por teclado.

## 5. Links e metadados

- Novas páginas devem ser linkadas a partir da página inicial.
- Use caminhos relativos entre as páginas do site.
- Metatags de compartilhamento devem usar a URL pública do site.
- Se a URL pública mudar, atualize as metatags correspondentes.
- Nomes de arquivos devem ser claros e sem espaços.

Não há regra específica de hospedagem: o projeto é um site estático.

## 6. Cards da página inicial

Todo novo card criado em `index.html` deve seguir estas regras:

- **Data de publicação obrigatória:** inclua a data no card com
  `<span class="card-date">` e o ícone de calendário, no formato
  “Publicado em DD/MM/AAAA”. A data fica logo abaixo da descrição, antes do
  rodapé do card.
- **Inserção no topo:** o novo card entra como primeiro item dentro de
  `.cards`, acima dos cards já existentes.
- **Ordem do mais novo para o mais antigo:** os cards ficam empilhados por data
  de publicação, do mais recente para o mais antigo. Em caso de empate,
  mantenha a ordem de publicação.
- **Ordem no HTML:** use a ordem do próprio HTML, não `order` ou `row-reverse`
  no CSS, para que leitores de tela e navegação por teclado sigam a mesma
  sequência visual.
- **Sem data desconhecida:** todo card novo precisa de uma data real de
  publicação; não use datas provisórias.

## 7. Compartilhamento

- Imagens de prévia em 1200×630, em JPEG e com tamanho reduzido.
- Inclua `og:title`, `og:description`, `og:url`, `og:image` e Twitter Card.
- Use sempre URL absoluta para a imagem.
- Para atualizar uma prévia em cache, troque o nome do arquivo ou use uma versão
  nova.

## 8. Qualidade

Antes de concluir uma alteração:

- teste em 320, 390, 768, 1000 e 1280px;
- confira que não há scroll horizontal;
- verifique o console do navegador;
- confira navegação por teclado e foco visível;
- rode uma auditoria de acessibilidade quando a mudança for visual.

## 9. Git

- Peça autorização individual antes do **commit**.
- Peça autorização individual antes do **push**.
- Não faça commit nem push sem confirmação.

## Checklist rápido

- [ ] O plano foi apresentado e aprovado?
- [ ] O conteúdo dos HTMLs originais foi preservado?
- [ ] A página funciona no celular?
- [ ] O botão de compartilhar está presente em páginas novas?
- [ ] Os links e metadados estão corretos?
- [ ] O card novo tem data de publicação e está no topo da lista?
- [ ] A alteração foi testada?
- [ ] A autorização para commit e push foi solicitada?
