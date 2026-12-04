import type { BlogPost } from "./post-types";

export const comoEmitirNfseSaoPaulo: BlogPost = {
  slug: "como-emitir-nfs-e-sao-paulo",
  title: "Como emitir NFS-e em São Paulo sem depender de intermediário",
  description:
    "RPS, CCM, certificado A1 e webservice da Prefeitura: o caminho completo para emitir NFS-e paulistana direto do seu sistema.",
  publishedAt: "2026-09-02",
  updatedAt: "2026-12-04",
  tag: "NFS-e",
  blocks: [
    {
      kind: "paragraph",
      text: "Em São Paulo a NFS-e nasce como RPS, o Recibo Provisório de Serviços. O seu sistema monta o XML, assina com o certificado A1 e envia ao webservice da Prefeitura. No retorno o município devolve o número definitivo da nota e o código de verificação. Sem esse retorno, o RPS ainda não é nota.",
    },
    {
      kind: "paragraph",
      text: "Quem emite pelo portal da Nota do Milhão preenche a mesma ficha na tela. Quem emite pelo próprio sistema manda o mesmo XML por SOAP 1.1 com mTLS. A Prefeitura não distingue os dois caminhos: ela confere o cadastro, o código de serviço e a assinatura.",
    },
    {
      kind: "heading",
      text: "O que a Prefeitura exige antes do primeiro envio",
    },
    {
      kind: "list",
      items: [
        "CNPJ ativo com CCM (Cadastro de Contribuinte Mobiliário) na cidade de São Paulo.",
        "Certificado A1 em arquivo .pfx, válido, com a senha em mãos. Ele assina o XML e autentica a conexão.",
        "Série e numeração de RPS definidas. Número repetido é rejeição na hora.",
        "Código de serviço da lista municipal, o mesmo item que aparece no cadastro de ISS do CCM.",
      ],
    },
    {
      kind: "paragraph",
      text: "O campo de inscrição municipal nos emissores é o CCM. Se ficar vazio, a Prefeitura recusa o prestador antes de olhar o serviço. O guia de CCM neste blog descreve onde conferir o número e o que precisa bater com o código de serviço.",
    },
    {
      kind: "heading",
      text: "Portal da Nota do Milhão ou o próprio sistema",
    },
    {
      kind: "paragraph",
      text: "No nfe.prefeitura.sp.gov.br você autentica com o A1, preenche tomador, serviço, valor e código, e envia o RPS. Serve para quem emite poucas notas e aceita digitar cada uma. O PDF oficial sai dali, na consulta do contribuinte.",
    },
    {
      kind: "paragraph",
      text: "No próprio sistema o fluxo é o mesmo XML, sem a tela da Prefeitura. O NFeFácil monta o RPS, assina e envia ao webservice da Nota do Milhão. O histórico fica no seu banco: número, data, código de verificação e o XML autorizado.",
    },
    {
      kind: "heading",
      text: "O caminho de uma emissão",
    },
    {
      kind: "list",
      items: [
        "Preencha tomador, discriminação, valor, alíquota de ISS e código de serviço.",
        "Defina a série (A é o padrão de quem começa) e o próximo número da sequência.",
        "O sistema monta o XML do RPS e assina com o certificado A1 (XMLDSig).",
        "O XML segue por SOAP 1.1 com mTLS até o webservice da Nota do Milhão.",
        "A Prefeitura devolve o número da NFS-e, a data de emissão e o código de verificação.",
      ],
    },
    {
      kind: "callout",
      title: "Série e número não são detalhe",
      text: "RPS rejeitado por numeração fora de sequência é o erro mais comum de quem começa. Defina a série antes da primeira emissão e mantenha a sequência por série, nunca por dia e nunca por cliente.",
    },
    {
      kind: "heading",
      text: "Como emitir o RPS",
    },
    {
      kind: "paragraph",
      text: "Se o último RPS autorizado na série A foi o 73, o próximo é o 74. Pular número ou repetir número é rejeição imediata. Se a Prefeitura recusar por código, assinatura ou cadastro, o mesmo número pode ser reenviado: rejeição não consome numeração. O número só é consumido quando a nota autoriza.",
    },
    {
      kind: "paragraph",
      text: "A discriminação precisa descrever o serviço prestado. Código 01880 com texto de desenvolvimento de site é o tipo de inconsistência que a fiscalização lê depois, mesmo quando o webservice autoriza. Alinhe o texto ao item da lista municipal.",
    },
    {
      kind: "heading",
      text: "O que guardar no retorno",
    },
    {
      kind: "list",
      items: [
        "Número da NFS-e (o da Prefeitura, distinto do número do RPS).",
        "Data de emissão devolvida no XML.",
        "Código de verificação, usado para consultar e imprimir no portal.",
        "O XML autorizado. O PDF é só a representação.",
      ],
    },
    {
      kind: "paragraph",
      text: "A impressão oficial sai de nfe.prefeitura.sp.gov.br, na consulta do contribuinte, com CCM, número da nota e código de verificação. Guarde os três. Sem o código, a consulta pública não fecha.",
    },
    {
      kind: "heading",
      text: "Rejeições que parecem bug do emissor",
    },
    {
      kind: "list",
      items: [
        "CCM vazio ou divergente do CNPJ: a Prefeitura nem autentica o prestador.",
        "Certificado A1 vencido ou no CPF do sócio: falha de mTLS ou de titular.",
        "Código de serviço fora da lista municipal ou incompatível com a atividade do CCM.",
        "RPS com número já usado na mesma série.",
      ],
    },
    {
      kind: "paragraph",
      text: "O ganho da emissão direta é latência (a resposta volta em segundos) e acesso ao XML original. O preço operacional é seu: certificado vencendo, código errado e assinatura inválida passam a aparecer na sua tela. Um emissor bem feito trata esses três antes da mensagem de erro.",
    },
  ],
};
