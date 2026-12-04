import type { BlogPost } from "./post-types";

export const codigoServicoNfse: BlogPost = {
  slug: "codigo-servico-nfse-sao-paulo",
  title: "Código de serviço na NFS-e de São Paulo: como escolher o certo",
  description:
    "O código liga a nota ao seu cadastro de ISS. Veja onde ele aparece, os erros que mais geram rejeição e como mapear os serviços da empresa.",
  publishedAt: "2026-10-14",
  updatedAt: "2026-12-04",
  tag: "NFS-e",
  blocks: [
    {
      kind: "paragraph",
      text: "O código de serviço é o que liga a nota ao seu cadastro de ISS. Na NFS-e paulistana ele vem da lista de serviços do município, baseada na LC 116 com desdobramentos próprios de São Paulo.",
    },
    {
      kind: "heading",
      text: "Onde olhar antes de escolher",
    },
    {
      kind: "list",
      items: [
        "No seu cadastro de contribuinte (CCM): a atividade que você declarou lá é a referência.",
        "Na lista de serviços do município, pelo item e subitem.",
        "Na última NFS-e emitida pela contabilidade, se a empresa já emitia antes.",
      ],
    },
    {
      kind: "heading",
      text: "O que costuma dar errado",
    },
    {
      kind: "list",
      items: [
        "Usar o código de outro município: a lista é parecida, o desdobramento não.",
        "Escolher um item guarda-chuva para tudo, que não bate com a atividade cadastrada.",
        "Acertar o código e errar a alíquota — o código não define a alíquota sozinho.",
        "Usar manutenção (14.01) para instalação, que é outro item da lista.",
      ],
    },
    {
      kind: "callout",
      title: "Rejeição de código não consome numeração",
      text: "Se a Prefeitura recusa o código, a nota nem é autorizada. Você corrige e reenvia sem queimar o número do RPS — o cuidado com a sequência vale para notas aceitas.",
    },
    {
      kind: "heading",
      text: "Código complementar municipal",
    },
    {
      kind: "paragraph",
      text: "Nos emissores o campo “código complementar municipal” (muitas vezes com asterisco de obrigatório) é o código de cinco dígitos da lista da Prefeitura de São Paulo. Não é o item da LC 116 (1.07, 14.01). Em São Paulo você manda 01880, 02690, 02879 — o desdobramento municipal, não o item federal.",
    },
    {
      kind: "heading",
      text: "Códigos que aparecem todo dia",
    },
    {
      kind: "list",
      items: [
        "01880 — assistência técnica.",
        "02690 — elaboração de programas de computadores (software).",
        "02691 — elaboração de software, inclusive jogos; licenciamento ou cessão de uso.",
        "02879 — assessoria e consultoria em informática.",
        "02917 — suporte técnico em informática, inclusive instalação e configuração.",
        "02933 — planejamento, confecção, manutenção e atualização de páginas eletrônicas.",
      ],
    },
    {
      kind: "paragraph",
      text: "A lista completa está no Anexo da IN SF/SUREM 08/2011. Confira o código no CCM antes de copiar o da nota do vizinho.",
    },
    {
      kind: "heading",
      text: "Um código por serviço real",
    },
    {
      kind: "paragraph",
      text: "Empresas que prestam três serviços diferentes precisam de três códigos, e não de um código médio. Vale mapear isso uma vez, guardar a lista e escolher na hora de emitir, em vez de redescobrir a cada nota.",
    },
    {
      kind: "paragraph",
      text: "Depois de mapeado, o código é a parte fácil: ele fica preso ao serviço e não muda de nota para nota.",
    },
  ],
};
