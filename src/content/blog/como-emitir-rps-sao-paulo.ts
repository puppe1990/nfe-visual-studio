import type { BlogPost } from "./post-types";

export const comoEmitirRpsSaoPaulo: BlogPost = {
  slug: "como-emitir-rps-sao-paulo",
  title: "Como emitir RPS em São Paulo e converter em NFS-e",
  description:
    "Série, número e conversão: o Recibo Provisório de Serviços é o que você envia à Prefeitura. A NFS-e só existe depois do retorno autorizado.",
  publishedAt: "2026-12-04",
  tag: "NFS-e",
  blocks: [
    {
      kind: "paragraph",
      text: "Em São Paulo você não “emite a NFS-e” no sentido de inventar o número da nota. Você emite um RPS — Recibo Provisório de Serviços — com série e número seus. A Prefeitura recebe, autoriza e devolve o número definitivo da NFS-e e o código de verificação.",
    },
    {
      kind: "heading",
      text: "O que vai no RPS",
    },
    {
      kind: "list",
      items: [
        "Série (em geral uma letra, como A) e número sequencial, sem furo.",
        "CNPJ do emitente e CCM.",
        "Tomador com documento e endereço.",
        "Código de serviço da lista municipal, discriminação, valor e alíquota de ISS.",
      ],
    },
    {
      kind: "heading",
      text: "Série e número",
    },
    {
      kind: "paragraph",
      text: "A sequência é por série, não por dia e não por cliente. Se o último RPS autorizado na série A foi o 73, o próximo é o 74. Pular número ou repetir número é rejeição imediata. Trocar de série no meio do mês só faz sentido se você realmente abriu outra numeração e pretende mantê-la.",
    },
    {
      kind: "callout",
      title: "Rejeição não queima o número",
      text: "RPS recusado por código, assinatura ou cadastro não vira NFS-e. Você corrige o XML e reenvia o mesmo número. O número só é consumido quando a Prefeitura autoriza.",
    },
    {
      kind: "heading",
      text: "A conversão",
    },
    {
      kind: "list",
      items: [
        "O sistema assina o XML do RPS com o certificado A1 (XMLDSig).",
        "O envio vai por SOAP 1.1 com mTLS ao webservice da Nota do Milhão.",
        "No retorno vêm o número da NFS-e, a data de emissão e o código de verificação.",
        "Com o código de verificação a nota fica consultável no portal da Prefeitura.",
      ],
    },
    {
      kind: "paragraph",
      text: "Cancelar um RPS que ainda não converteu é uma operação. Cancelar uma NFS-e já autorizada é outra, com prazo e motivo. Não misture os dois no mesmo botão.",
    },
    {
      kind: "quote",
      text: "O RPS é seu. A NFS-e é o carimbo da Prefeitura em cima dele.",
    },
  ],
};
