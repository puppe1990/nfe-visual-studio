import type { BlogPost } from "./post-types";

export const emitirNotaFiscalPrefeituraSaoPaulo: BlogPost = {
  slug: "emitir-nota-fiscal-prefeitura-sao-paulo",
  title: "Como emitir nota fiscal na Prefeitura de São Paulo",
  description:
    "CCM, certificado A1, RPS e código de serviço: o caminho no portal da Nota do Milhão e o mesmo envio quando o sistema fala direto com o webservice.",
  publishedAt: "2026-12-04",
  tag: "NFS-e",
  blocks: [
    {
      kind: "paragraph",
      text: "A emissão de nota fiscal de serviço em São Paulo passa pela Prefeitura, não pela SEFAZ. O nome oficial do documento é NFS-e. O site da Nota do Milhão e o webservice SOAP recebem o mesmo RPS: a diferença é só quem monta o XML.",
    },
    {
      kind: "heading",
      text: "O que a Prefeitura exige",
    },
    {
      kind: "list",
      items: [
        "CNPJ com CCM ativo no município.",
        "Certificado digital A1 da empresa, em arquivo .pfx.",
        "Código de serviço da lista municipal, alinhado à atividade do CCM.",
        "Série e numeração de RPS definidas, sem repetir número.",
      ],
    },
    {
      kind: "heading",
      text: "Pelo portal da Nota do Milhão",
    },
    {
      kind: "paragraph",
      text: "No nfe.prefeitura.sp.gov.br você autentica com o A1, preenche o tomador, o serviço, o valor e o código, e envia o RPS. A Prefeitura converte em NFS-e e libera a consulta e o PDF. Serve para quem emite poucas notas e aceita digitar cada uma.",
    },
    {
      kind: "heading",
      text: "Pelo próprio sistema",
    },
    {
      kind: "paragraph",
      text: "O sistema monta o XML do RPS, assina com o A1 e envia ao mesmo webservice. O retorno traz número, data e código de verificação. É o caminho de quem emite todo dia e quer o histórico no próprio banco, sem fila de intermediário.",
    },
    {
      kind: "callout",
      title: "Serviço e mercadoria são prefeituras diferentes",
      text: "NFS-e é Prefeitura (ISS). NF-e modelo 55 é SEFAZ (ICMS). Quem vende equipamento e instala emite as duas. O portal da Prefeitura não autoriza mercadoria.",
    },
    {
      kind: "heading",
      text: "Como conferir a nota depois",
    },
    {
      kind: "list",
      items: [
        "Guarde o número da NFS-e e o código de verificação do retorno.",
        "Consulte no portal da Prefeitura: a impressão oficial sai de lá.",
        "O XML autorizado é o documento. O PDF é só a representação.",
      ],
    },
    {
      kind: "quote",
      text: "A Prefeitura autoriza. O emissor só precisa chegar lá com o RPS certo.",
    },
  ],
};
