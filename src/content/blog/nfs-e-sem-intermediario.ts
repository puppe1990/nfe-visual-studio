import type { BlogPost } from "./post-types";

export const nfseSemIntermediario: BlogPost = {
  slug: "nfs-e-sem-intermediario",
  title: "NFS-e sem intermediário: o que muda quando você fala direto com a Prefeitura",
  description:
    "O intermediário só entrega o XML no webservice. Veja o que você ganha e o que assume ao cortar essa camada do processo de emissão.",
  publishedAt: "2026-10-27",
  updatedAt: "2026-12-04",
  tag: "NFS-e",
  blocks: [
    {
      kind: "paragraph",
      text: "Intermediário de nota faz uma coisa só: pega o seu XML e entrega ao webservice oficial. É uma camada útil quando o seu sistema não fala SOAP, e uma camada cara quando ele já fala. Focus, TecnoSpeed e equivalentes vivem nesse meio: recebem o seu certificado, montam a fila e devolvem o retorno da Prefeitura.",
    },
    {
      kind: "heading",
      text: "O que você entrega quando terceiriza a emissão",
    },
    {
      kind: "list",
      items: [
        "O certificado A1 da empresa, com a senha, para outra pessoa.",
        "O histórico de notas em um banco que não é seu.",
        "A latência: cada emissão vira uma fila de terceiro.",
        "A escolha do próprio preço, que passa a depender do fornecedor.",
      ],
    },
    {
      kind: "paragraph",
      text: "Quando a mensalidade atrasa ou a API muda, a nota pode existir na Prefeitura e o XML original não estar na sua máquina. A conciliação vira e-mail para o suporte do intermediário. Quem emite todo dia sente isso no primeiro RPS que falha no meio do caminho.",
    },
    {
      kind: "heading",
      text: "O que o webservice oficial já resolve",
    },
    {
      kind: "list",
      items: [
        "Assinatura XML com o seu certificado A1 (XMLDSig).",
        "Transporte SOAP 1.1 com mTLS.",
        "Autorização, cancelamento e inutilização.",
        "Consulta do histórico e impressão do PDF no portal do município.",
      ],
    },
    {
      kind: "paragraph",
      text: "O protocolo SOAP é o mesmo para todos. O que muda, e onde um emissor pronto economiza tempo, é o tratamento de rejeição, numeração e validade de certificado.",
    },
    {
      kind: "callout",
      title: "A conta real",
      text: "Uma nota que falha no meio do caminho e cujo XML original não está no seu lado custa conciliação: e-mail para o suporte, fila e, às vezes, reemissão no portal.",
    },
    {
      kind: "heading",
      text: "O que fica no seu lado",
    },
    {
      kind: "list",
      items: [
        "O XML assinado de cada RPS, com o retorno da Prefeitura.",
        "A sequência de série e número, para o próximo envio não colidir.",
        "O código de verificação, para consultar e imprimir no portal.",
      ],
    },
    {
      kind: "paragraph",
      text: "O NFeFácil envia o RPS no SOAP da Pref. SP. Não passa por Focus nem TecnoSpeed. O certificado A1 fica no seu cadastro, o histórico no seu banco, a numeração da série A sob o seu controle. O mesmo A1 assina a NF-e 55 na SEFAZ da UF do emitente.",
    },
    {
      kind: "heading",
      text: "Como testar sem risco",
    },
    {
      kind: "paragraph",
      text: "Comece emitindo uma nota com valor simbólico e cancele em seguida, dentro do prazo da Prefeitura. Se o XML e o PDF batem com o seu cadastro de contribuinte (CCM, código de serviço, tomador), o caminho está pronto para valer. Confira também se o próximo número da série avançou só depois da autorização.",
    },
    {
      kind: "paragraph",
      text: "Quem já tem histórico no município pode importar as NFS-e que a Pref. SP já tem no CCM. O emissor consulta o webservice e grava as notas no banco local. Isso evita o buraco de “a partir de hoje” no meio de um ano fiscal.",
    },
    {
      kind: "heading",
      text: "O que você assume",
    },
    {
      kind: "paragraph",
      text: "Certificado vencendo, código de serviço errado e RPS fora de sequência passam a ser problema seu. Um emissor direto mostra esses três na tela, com o texto que a Prefeitura devolveu. A responsabilidade é o preço de cortar a fila.",
    },
  ],
};
