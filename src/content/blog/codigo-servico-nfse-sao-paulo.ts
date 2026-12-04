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
      text: "O código de serviço é o que liga a nota ao seu cadastro de ISS. Na NFS-e paulistana ele vem da lista de serviços do município, baseada na LC 116 com desdobramentos próprios de São Paulo. O webservice da Nota do Milhão cobra o código de cinco dígitos, o complementar municipal. O item federal escrito 1.07 ou 14.01 é outra lista.",
    },
    {
      kind: "heading",
      text: "Onde olhar antes de escolher",
    },
    {
      kind: "list",
      items: [
        "No CCM: a atividade que você declarou lá é a referência. Código fora dessa atividade volta como incompatível.",
        "Na lista de serviços do município, pelo item e subitem, no Anexo da IN SF/SUREM 08/2011.",
        "Na última NFS-e emitida pela contabilidade, se a empresa já emitia antes. Confira se o código ainda existe na lista vigente.",
      ],
    },
    {
      kind: "paragraph",
      text: "Empresas novas costumam copiar o código da nota de um colega. A lista é parecida entre municípios, o desdobramento não. Um 14.01 de outro município não entra no XML paulistano.",
    },
    {
      kind: "heading",
      text: "Código complementar municipal",
    },
    {
      kind: "paragraph",
      text: "Nos emissores o campo \"código complementar municipal\" (muitas vezes com asterisco de obrigatório) é o código de cinco dígitos da lista da Prefeitura de São Paulo. O item da LC 116 (1.07, 14.01) é outra lista. Em São Paulo o XML leva 01880, 02690, 02879: o desdobramento municipal.",
    },
    {
      kind: "paragraph",
      text: "A LC 116 organiza os serviços em itens (1.07, 14.01, 17.06). São Paulo desdobra cada item em vários códigos de cinco dígitos. Assistência técnica, suporte em informática e manutenção de páginas eletrônicas caem em códigos diferentes, mesmo quando o item federal parece o mesmo.",
    },
    {
      kind: "callout",
      title: "Rejeição de código não consome numeração",
      text: "Se a Prefeitura recusa o código, a nota nem é autorizada. Você corrige e reenvia sem queimar o número do RPS. O cuidado com a sequência vale para notas aceitas.",
    },
    {
      kind: "heading",
      text: "Códigos que aparecem todo dia",
    },
    {
      kind: "list",
      items: [
        "01880: assistência técnica.",
        "02690: elaboração de programas de computadores (software).",
        "02691: elaboração de software, inclusive jogos; licenciamento ou cessão de uso.",
        "02879: assessoria e consultoria em informática.",
        "02917: suporte técnico em informática, inclusive instalação e configuração.",
        "02933: planejamento, confecção, manutenção e atualização de páginas eletrônicas.",
      ],
    },
    {
      kind: "paragraph",
      text: "A lista completa está no Anexo da IN SF/SUREM 08/2011. Confira o código no CCM antes de copiar o da nota do vizinho. No NFeFácil o campo de serviço usa essa lista municipal; o padrão de quem começa em assistência técnica é 01880.",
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
        "Acertar o código e errar a alíquota. O código não define a alíquota sozinho.",
        "Usar manutenção (14.01 na LC 116) para instalação, que é outro item da lista.",
        "Mandar o item federal (1.07) no campo de cinco dígitos. O webservice espera 02690, não 1.07.",
      ],
    },
    {
      kind: "heading",
      text: "Alíquota é outro campo",
    },
    {
      kind: "paragraph",
      text: "O código diz qual serviço você prestou. A alíquota de ISS vem da legislação municipal e do regime da empresa (Simples ou fora). Em São Paulo, para a maior parte desses itens de informática, a alíquota cheia é 5%. Quem está no Simples informa a alíquota de acordo com a faixa. Errar a alíquota com o código certo ainda rejeita ou, pior, autoriza com valor errado.",
    },
    {
      kind: "heading",
      text: "Um código por serviço real",
    },
    {
      kind: "paragraph",
      text: "Empresas que prestam três serviços diferentes precisam de três códigos. Mapeie uma vez, guarde a lista no cadastro de serviços e escolha na hora de emitir. Depois de mapeado, o código fica preso ao serviço e não muda de nota para nota.",
    },
    {
      kind: "paragraph",
      text: "Se a empresa vende software (02690 ou 02691), faz consultoria (02879) e ainda mantém o site do cliente (02933), cada RPS leva o código daquele serviço. Misturar os três num único item “informática” é o atalho que a fiscalização lê no XML.",
    },
  ],
};
