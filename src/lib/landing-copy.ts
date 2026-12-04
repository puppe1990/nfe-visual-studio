export const LANDING_HERO = {
  kicker: "Pref. SP e SEFAZ",
  title: "NFS-e Paulistana na Prefeitura",
  subtitle: "NF-e 55 na SEFAZ",
  lede: "Você assina com o certificado A1 da empresa. O XML vai à Pref. SP e à SEFAZ da UF, sem Focus, sem TecnoSpeed e sem token de terceiro.",
  bullets: [
    "A NFS-e autorizada entra no portal da Pref. SP",
    "A NF-e 55 segue o XML 4.00 da SEFAZ da UF",
    "O A1 da empresa assina. Sem token de terceiro",
  ],
} as const;

export const LANDING_PROOF = [
  "NFS-e na Prefeitura de São Paulo",
  "NF-e 55 na SEFAZ da UF",
  "Assinatura com o A1 da empresa",
  "Sem Focus e sem TecnoSpeed",
] as const;

export const LANDING_COMPARE = {
  title: "Assine com o A1 da empresa",
  lede: "O emitente assina. O XML chega na Pref. SP ou na SEFAZ da UF.",
  problem: {
    heading: "Token de terceiro",
    items: [
      "A assinatura passa por um token de Focus ou TecnoSpeed",
      "O SOAP da Pref. SP e da SEFAZ fala com o gateway",
      "O certificado fica no provedor",
    ],
  },
  solution: {
    heading: "NFeFácil",
    items: [
      "Você sobe o PFX A1 da empresa em Configurações",
      "O SOAP vai com mTLS ao webservice oficial",
      "NFS-e na Pref. SP; NF-e 55 na SEFAZ da UF",
    ],
  },
} as const;

export const LANDING_PRODUCTS_HEADING = {
  title: "NFS-e Paulistana e NF-e 55",
  lede: "Serviço na Pref. SP. Mercadoria na SEFAZ da UF.",
} as const;

export const LANDING_PRODUCTS = [
  {
    kicker: "Serviço",
    title: "NFS-e Paulistana",
    text: "RPS assinado com o A1, códigos oficiais da Pref. SP e o PDF no portal da Prefeitura. Você importa o histórico que o município já tem.",
  },
  {
    kicker: "Mercadoria",
    title: "NF-e modelo 55",
    text: "XML 4.00 na SEFAZ da UF do emitente: autorização, cancelamento e inutilização. Sem provedor no meio do SOAP.",
  },
] as const;

export const LANDING_CAPABILITIES = [
  {
    kicker: "Certificado",
    title: "A1 da empresa",
    text: "O PFX fica na conta. Sem token de terceiro.",
  },
  {
    kicker: "Pref. SP",
    title: "Histórico no CCM",
    text: "Importa o histórico de NFS-e que a Pref. SP já tem no CCM.",
  },
  {
    kicker: "SEFAZ",
    title: "Cancelar e inutilizar",
    text: "NF-e 55: autorização, cancelamento e inutilização na SEFAZ.",
  },
] as const;

export const LANDING_INTEGRATIONS = {
  title: "Pref. SP e SEFAZ",
  lede: "A conta fala com o webservice oficial. Sem app de terceiro no meio.",
  items: [
    {
      name: "Prefeitura de São Paulo",
      text: "NFS-e Paulistana (Nota do Milhão). RPS assinado, códigos oficiais, PDF no portal.",
    },
    {
      name: "SEFAZ da UF",
      text: "NF-e modelo 55, XML 4.00. Autorização, cancelamento e inutilização.",
    },
  ],
} as const;

export const LANDING_HOW = {
  title: "Como você emite",
  lede: "CNPJ, CCM e o A1. Depois o tomador. Depois a nota.",
} as const;

export const LANDING_STEPS = [
  {
    n: "01",
    title: "Cadastre o emitente",
    text: "CNPJ, CCM e o certificado A1 em Configurações",
  },
  {
    n: "02",
    title: "Inclua o tomador",
    text: "Documento e endereço — a nota sai no CNPJ da sua empresa",
  },
  {
    n: "03",
    title: "Emita a nota",
    text: "NFS-e na Pref. SP agora — NF-e 55 quando a SEFAZ estiver no modo real",
  },
] as const;

export const LANDING_FAQ_HEADING = "Perguntas de quem já emite";

export const LANDING_FAQ = [
  {
    q: "Preciso de certificado A1?",
    a: "Sim, o PFX da empresa. Sem token de terceiro.",
  },
  {
    q: "Emite NFS-e fora de São Paulo?",
    a: "Não. NFS-e só na Pref. SP (Nota do Milhão). NF-e 55 na SEFAZ da UF do emitente.",
  },
  {
    q: "Vocês passam por Focus ou TecnoSpeed?",
    a: "Não. A chamada é SOAP com mTLS no webservice oficial.",
  },
  {
    q: "Tem mensalidade?",
    a: "A conta é grátis neste momento. Esta página não tem tabela de planos.",
  },
] as const;

export const LANDING_CTA = {
  title: "Emitir a próxima NFS-e",
  lede: "Cadastro com CNPJ e o A1 da empresa. A conta é grátis neste momento.",
} as const;

export const LANDING_RPS = {
  series: "A",
  number: "0072",
  customer: "Avant Projetos Ltda",
  service: "01880 · assistência",
  amount: "R$ 2.000,00",
} as const;

export const LANDING_GITHUB = "https://github.com/puppe1990/nfe-visual-studio";
