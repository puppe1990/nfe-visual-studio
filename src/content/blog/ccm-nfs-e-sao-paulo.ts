import type { BlogPost } from "./post-types";

export const ccmNfseSaoPaulo: BlogPost = {
  slug: "ccm-nfs-e-sao-paulo",
  title: "CCM em São Paulo: o cadastro que libera a NFS-e",
  description:
    "Sem CCM a Prefeitura recusa o RPS. Veja o que é o Cadastro de Contribuinte Mobiliário, onde conferir a inscrição e o que precisa bater com o código de serviço.",
  publishedAt: "2026-12-04",
  updatedAt: "2026-12-04",
  tag: "NFS-e",
  blocks: [
    {
      kind: "paragraph",
      text: "CCM é o Cadastro de Contribuinte Mobiliário da cidade de São Paulo. Na prática é a inscrição municipal: o número que a Prefeitura usa para saber quem você é no ISS. Sem CCM ativo, o webservice da Nota do Milhão recusa o RPS antes mesmo de olhar o XML.",
    },
    {
      kind: "paragraph",
      text: "Quem abre empresa em São Paulo recebe o CCM na inscrição municipal. Quem já emitia pelo portal da Nota do Milhão usa o mesmo número no login com o certificado. Quem emite pelo próprio sistema manda esse número no XML do RPS, no campo de inscrição municipal.",
    },
    {
      kind: "heading",
      text: "Onde conferir",
    },
    {
      kind: "list",
      items: [
        "No comprovante de inscrição municipal que a empresa recebeu na abertura ou na alteração cadastral.",
        "No portal da Prefeitura, pela consulta de CCM com o CNPJ.",
        "Na última NFS-e emitida: o emitente traz a inscrição municipal no cabeçalho.",
      ],
    },
    {
      kind: "callout",
      title: "Inscrição municipal é o CCM",
      text: "Nos formulários de emissor o campo costuma se chamar IM ou inscrição municipal. Em São Paulo esse número é o CCM. Se o campo ficar vazio, a Prefeitura nem autentica o prestador.",
    },
    {
      kind: "heading",
      text: "O que precisa bater com a nota",
    },
    {
      kind: "paragraph",
      text: "O CCM guarda a atividade que você declarou. O código de serviço da NFS-e precisa ser coerente com essa atividade. Assistência técnica (01880) numa empresa cadastrada só como comércio é o tipo de rejeição que aparece como “código incompatível” e faz parecer que o emissor quebrou.",
    },
    {
      kind: "paragraph",
      text: "Se a empresa passou a prestar software e o CCM ainda descreve só comércio, a correção é cadastral, na Prefeitura, antes da próxima nota. Trocar o código no emissor sem atualizar o CCM só empurra a mesma rejeição para o RPS seguinte.",
    },
    {
      kind: "heading",
      text: "Antes da primeira emissão",
    },
    {
      kind: "list",
      items: [
        "CNPJ ativo na Receita.",
        "CCM ativo na Prefeitura do município onde o serviço é prestado. Em São Paulo, a cidade.",
        "Certificado A1 no CNPJ do emitente, não no CPF do sócio.",
        "Código de serviço da lista municipal alinhado à atividade do CCM.",
      ],
    },
    {
      kind: "paragraph",
      text: "No NFeFácil o CCM entra no cadastro da empresa, junto com o A1. A emissão recusa sair se a inscrição municipal estiver vazia. Isso poupa um round-trip até o SOAP só para ouvir que o prestador não foi autenticado.",
    },
    {
      kind: "heading",
      text: "CCM e o portal",
    },
    {
      kind: "paragraph",
      text: "Quem emite pelo portal da Nota do Milhão informa o CCM no login com o certificado. Quem emite pelo próprio sistema manda o mesmo número no XML do RPS. A Prefeitura não distingue os dois caminhos: ela confere o cadastro. A consulta pública da nota também pede o CCM, o número da NFS-e e o código de verificação.",
    },
    {
      kind: "paragraph",
      text: "Se a empresa mudou de endereço ou de atividade, atualize o CCM antes de emitir. Divergência entre o XML e o cadastro municipal é rejeição clássica, e o texto do retorno quase nunca fala \"atualize o CCM\": fala em prestador inválido ou código incompatível.",
    },
  ],
};
