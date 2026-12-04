import type { BlogPost } from "./post-types";

export const nfeOuNfse: BlogPost = {
  slug: "nfe-ou-nfse-qual-usar",
  title: "NF-e ou NFS-e: qual nota a sua empresa precisa emitir",
  description:
    "Serviço vai em NFS-e, mercadoria vai em NF-e. Veja como decidir quando a empresa vende os dois e por que errar isso custa caro.",
  publishedAt: "2026-10-01",
  updatedAt: "2026-12-04",
  tag: "NF-e",
  blocks: [
    {
      kind: "paragraph",
      text: "A confusão é comum porque as duas são chamadas de nota fiscal eletrônica. A diferença está no que você vende: serviço vai em NFS-e, mercadoria vai em NF-e. Uma empresa pode precisar das duas na mesma semana, e cada uma fala com um fisco diferente.",
    },
    {
      kind: "heading",
      text: "NFS-e: serviço",
    },
    {
      kind: "list",
      items: [
        "Competência municipal: quem manda é a prefeitura do local da prestação.",
        "Em São Paulo o webservice é próprio, operado pela Nota do Milhão.",
        "Incide ISS, com alíquota definida pelo município e pelo código de serviço.",
        "Não existe modelo 55: NFS-e é NFS-e em todo o país.",
      ],
    },
    {
      kind: "paragraph",
      text: "O tomador de um serviço de assistência técnica em São Paulo recebe NFS-e paulistana, mesmo se a sede dele for em outra UF. O prestador precisa de CCM na cidade, certificado A1 e código da lista municipal. O portal da Prefeitura não autoriza mercadoria.",
    },
    {
      kind: "heading",
      text: "NF-e: mercadoria",
    },
    {
      kind: "list",
      items: [
        "Competência estadual: SEFAZ da UF do emitente.",
        "Layout 4.00, chave de acesso com 44 dígitos e DANFE para circulação.",
        "Incide ICMS quando a operação é tributada.",
        "Modelo 55 é a nota clássica; a 65 é o cupom fiscal do varejo (NFC-e).",
      ],
    },
    {
      kind: "paragraph",
      text: "A NF-e 55 circula com a mercadoria. Sem ela, a carga não tem documento fiscal de trânsito. Quem só presta serviço e nunca vende produto não emite modelo 55. Quem só vende produto e nunca presta serviço não emite NFS-e.",
    },
    {
      kind: "heading",
      text: "Quando é os dois",
    },
    {
      kind: "paragraph",
      text: "Uma empresa que instala e vende equipamento, por exemplo: o serviço de instalação é NFS-e, o equipamento é NF-e. Emitir tudo como serviço, ou tudo como mercadoria, é uma das causas mais comuns de autuação em empresas pequenas. O valor do equipamento no ISS e o valor da mão de obra no ICMS são o mesmo erro, invertido.",
    },
    {
      kind: "paragraph",
      text: "Na prática você fecha duas operações. A NF-e 55 sai com CFOP de venda, NCM do produto e destinatário. A NFS-e sai com código de serviço, discriminação da instalação e tomador. Os totais não precisam ser iguais; cada nota cobre o que ela descreve.",
    },
    {
      kind: "callout",
      title: "Regra prática",
      text: "Pergunte o que está sendo entregue: trabalho (NFS-e) ou coisa (NF-e). Se a resposta for as duas, são duas notas.",
    },
    {
      kind: "heading",
      text: "Quem autoriza cada uma",
    },
    {
      kind: "paragraph",
      text: "NFS-e paulistana: Prefeitura de São Paulo, SOAP 1.1, mTLS com o A1, RPS convertido em nota. NF-e 55: SEFAZ da UF do emitente, também com o mesmo A1. Um certificado, dois destinos. O NFeFácil mantém os dois fluxos no mesmo cadastro de clientes e produtos.",
    },
    {
      kind: "list",
      items: [
        "Serviço em São Paulo: emita NFS-e no webservice da Pref. SP.",
        "Mercadoria: emita NF-e 55 na SEFAZ da UF do emitente.",
        "Os dois no mesmo pedido: duas notas, dois XMLs, dois retornos.",
      ],
    },
    {
      kind: "paragraph",
      text: "Se a dúvida for só o código de serviço da NFS-e, o guia de código complementar municipal neste blog lista os seis itens que mais aparecem (01880, 02690, 02691, 02879, 02917, 02933) e a diferença para o item da LC 116.",
    },
  ],
};
