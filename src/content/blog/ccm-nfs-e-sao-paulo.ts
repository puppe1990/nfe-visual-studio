import type { BlogPost } from "./post-types";

export const ccmNfseSaoPaulo: BlogPost = {
  slug: "ccm-nfs-e-sao-paulo",
  title: "CCM em São Paulo: o cadastro que libera a NFS-e",
  description:
    "Sem CCM a Prefeitura recusa o RPS. Veja o que é o Cadastro de Contribuinte Mobiliário, onde conferir a inscrição e o que precisa bater com o código de serviço.",
  publishedAt: "2026-12-04",
  tag: "NFS-e",
  blocks: [
    {
      kind: "paragraph",
      text: "CCM é o Cadastro de Contribuinte Mobiliário da cidade de São Paulo. Na prática é a inscrição municipal: o número que a Prefeitura usa para saber quem você é no ISS. Sem CCM ativo, o webservice da Nota do Milhão recusa o RPS antes mesmo de olhar o XML.",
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
      kind: "heading",
      text: "O que precisa bater com a nota",
    },
    {
      kind: "paragraph",
      text: "O CCM guarda a atividade que você declarou. O código de serviço da NFS-e precisa ser coerente com essa atividade. Assistência técnica (01880) numa empresa cadastrada só como comércio é o tipo de rejeição que aparece como “código incompatível” e faz parecer que o emissor quebrou.",
    },
    {
      kind: "callout",
      title: "Inscrição municipal é o CCM",
      text: "Nos formulários de emissor o campo costuma se chamar IM ou inscrição municipal. Em São Paulo esse número é o CCM. Se o campo ficar vazio, a Prefeitura nem autentica o prestador.",
    },
    {
      kind: "heading",
      text: "Antes da primeira emissão",
    },
    {
      kind: "list",
      items: [
        "CNPJ ativo na Receita.",
        "CCM ativo na Prefeitura do município onde o serviço é prestado — em São Paulo, a cidade.",
        "Certificado A1 no CNPJ do emitente, não no CPF do sócio.",
        "Código de serviço da lista municipal alinhado à atividade do CCM.",
      ],
    },
    {
      kind: "paragraph",
      text: "Quem emite pelo portal da Nota do Milhão informa o CCM no login com o certificado. Quem emite pelo próprio sistema manda o mesmo número no XML do RPS. A Prefeitura não distingue os dois caminhos: ela confere o cadastro.",
    },
    {
      kind: "quote",
      text: "A nota começa no cadastro. O XML só confirma o que o CCM já disse.",
    },
  ],
};
