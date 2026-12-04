import type { BlogPost } from "./post-types";

export const certificadoA1: BlogPost = {
  slug: "certificado-a1-nfse-nfe",
  title: "Certificado A1 para NFS-e e NF-e: o que conferir antes de emitir",
  description:
    "Titular, validade, senha e cadeia ICP-Brasil: os cinco pontos que fazem o certificado A1 assinar e autenticar sem erro.",
  publishedAt: "2026-09-18",
  updatedAt: "2026-12-04",
  tag: "Certificado",
  blocks: [
    {
      kind: "paragraph",
      text: "NFS-e e NF-e têm o mesmo pré-requisito no Brasil: um certificado digital do tipo A1. É o arquivo .pfx (PKCS#12) com a chave privada da empresa. Sem ele não existe assinatura XML válida e, na maior parte dos webservices, nem conexão.",
    },
    {
      kind: "heading",
      text: "A1 e A3 não são intercambiáveis",
    },
    {
      kind: "paragraph",
      text: "O A3 mora em token ou cartão e exige o dispositivo plugado a cada assinatura. O A1 é um arquivo de validade curta, em geral um ano, protegido por senha, que um servidor consegue usar sozinho. Por isso todo emissor automático trabalha com A1. Subir um .cer no lugar do .pfx também falha: o .cer traz só o certificado público, sem a chave privada.",
    },
    {
      kind: "paragraph",
      text: "A1 se compra em qualquer autoridade certificadora da cadeia ICP-Brasil. O emissor não emite o certificado: ele só usa o arquivo que você já tem. No NFeFácil o .pfx entra em Configurações, com a senha, e fica cifrado no servidor.",
    },
    {
      kind: "heading",
      text: "Cinco coisas para conferir",
    },
    {
      kind: "list",
      items: [
        "O titular do certificado é o CNPJ do emitente, não o CPF do sócio.",
        "A validade cobre todo o período em que você vai emitir.",
        "A senha está guardada em local seguro e sem espaço sobrando no início ou no fim.",
        "A cadeia ICP-Brasil está instalada na máquina ou no servidor que assina.",
        "O arquivo está em .pfx ou .p12, nunca apenas o .cer.",
      ],
    },
    {
      kind: "callout",
      title: "Titular errado derruba a emissão",
      text: "Um A1 no CPF do responsável até assina XML, mas a Prefeitura e a SEFAZ rejeitam porque o emitente da nota é o CNPJ. Confira o titular antes de subir o arquivo.",
    },
    {
      kind: "heading",
      text: "Por que o certificado aparece em dois lugares",
    },
    {
      kind: "paragraph",
      text: "Na assinatura, ele prova que o XML saiu da sua empresa (XMLDSig). No transporte, ele autentica a conexão mTLS com a Prefeitura ou com a SEFAZ. Um certificado vencido derruba as duas coisas ao mesmo tempo, e o erro que aparece na tela muitas vezes fala só da segunda: falha de handshake, timeout, “unable to verify the first certificate”.",
    },
    {
      kind: "paragraph",
      text: "Na NFS-e paulistana o webservice da Nota do Milhão exige o mTLS. Sem o A1 da empresa a conexão nem abre. Na NF-e 55 a SEFAZ da UF do emitente faz o mesmo papel. Um único .pfx serve para os dois, desde que o titular seja o CNPJ que emite.",
    },
    {
      kind: "heading",
      text: "Quando trocar",
    },
    {
      kind: "paragraph",
      text: "Troque antes do vencimento, com folga de alguns dias. A troca no emissor é só subir o novo .pfx e a nova senha em Configurações. As notas já emitidas continuam válidas: a assinatura delas está no XML, não no certificado atual.",
    },
    {
      kind: "paragraph",
      text: "Se o A1 vencer no meio do expediente, as emissões param até o arquivo novo entrar. Não existe “emissão de emergência” sem certificado. Quem emite todo dia agenda a renovação com a autoridade certificadora duas semanas antes da data de notAfter.",
    },
    {
      kind: "heading",
      text: "Senha e arquivo",
    },
    {
      kind: "paragraph",
      text: "A senha do .pfx é a que a autoridade certificadora definiu na emissão, ou a que você escolheu ao exportar. Espaço no começo ou no fim, caps lock e senha de outro certificado são as causas mais chatas de “senha inválida”. O emissor precisa da senha certa na hora de abrir o PKCS#12; depois disso ela não viaja no XML.",
    },
    {
      kind: "list",
      items: [
        "Guarde o .pfx fora do e-mail em que chegou.",
        "Não compartilhe a senha no mesmo arquivo do certificado.",
        "Quando um funcionário sai, troque o A1 se ele tinha a senha.",
      ],
    },
  ],
};
