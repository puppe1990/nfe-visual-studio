import { faker } from "@faker-js/faker";
import { describe, expect, it } from "vitest";

import { listBlogPosts, type BlogPost } from "./blog";
import {
  buildBlogIndexJsonLd,
  buildBlogPostingJsonLd,
  buildBreadcrumbListJsonLd,
  buildSoftwareApplicationJsonLd,
  buildWebSiteJsonLd,
  serializeJsonLd,
} from "./blog-jsonld";

faker.seed(20261204);

const SITE = "https://nfe.gestaobem.com";

function makePost(overrides: Partial<BlogPost> = {}): BlogPost {
  return {
    slug: faker.helpers.slugify(faker.lorem.words(3)).toLowerCase(),
    title: faker.lorem.sentence(6).replace(/\.$/, ""),
    description: faker.lorem.sentence(12),
    publishedAt: "2026-10-14",
    tag: "NFS-e",
    blocks: [{ kind: "paragraph", text: faker.lorem.sentences(2) }],
    ...overrides,
  };
}

describe("buildBlogPostingJsonLd", () => {
  it("monta BlogPosting com URL absoluta, datas e editora", () => {
    const post = makePost({
      slug: "codigo-servico-nfse-sao-paulo",
      title: "Código de serviço na NFS-e de São Paulo",
      description: faker.lorem.sentence(14),
      publishedAt: "2026-10-14",
      updatedAt: "2026-12-04",
      tag: "NFS-e",
    });

    const jsonLd = buildBlogPostingJsonLd(post, SITE);

    expect(jsonLd["@context"]).toBe("https://schema.org");
    expect(jsonLd["@type"]).toBe("BlogPosting");
    expect(jsonLd.headline).toBe(post.title);
    expect(jsonLd.description).toBe(post.description);
    expect(jsonLd.datePublished).toBe("2026-10-14");
    expect(jsonLd.dateModified).toBe("2026-12-04");
    expect(jsonLd.inLanguage).toBe("pt-BR");
    expect(jsonLd.url).toBe(`${SITE}/blog/codigo-servico-nfse-sao-paulo`);
    expect(jsonLd.mainEntityOfPage).toEqual({
      "@type": "WebPage",
      "@id": `${SITE}/blog/codigo-servico-nfse-sao-paulo`,
    });
    expect(jsonLd.image).toBe(`${SITE}/img/blog/codigo-servico-nfse-sao-paulo.jpg`);
    expect(jsonLd.author).toEqual({ "@type": "Organization", name: "NFeFácil" });
    expect(jsonLd.publisher).toEqual({
      "@type": "Organization",
      name: "NFeFácil",
      logo: { "@type": "ImageObject", url: `${SITE}/og.png` },
    });
    expect(jsonLd.keywords).toBe("NFS-e");
  });

  it("usa publishedAt como dateModified quando o post não foi atualizado", () => {
    const post = makePost({ publishedAt: "2026-09-02", updatedAt: undefined });

    expect(buildBlogPostingJsonLd(post, SITE).dateModified).toBe("2026-09-02");
  });

  it("não duplica a barra quando o siteUrl termina em barra", () => {
    const post = makePost({ slug: "rps" });

    expect(buildBlogPostingJsonLd(post, `${SITE}/`).url).toBe(`${SITE}/blog/rps`);
  });
});

describe("buildBreadcrumbListJsonLd", () => {
  it("encadeia início, blog e o artigo", () => {
    const jsonLd = buildBreadcrumbListJsonLd(
      [
        { name: "Início", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: "Código de serviço", path: "/blog/codigo-servico-nfse-sao-paulo" },
      ],
      SITE,
    );

    expect(jsonLd["@type"]).toBe("BreadcrumbList");
    expect(jsonLd.itemListElement).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: `${SITE}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Código de serviço",
        item: `${SITE}/blog/codigo-servico-nfse-sao-paulo`,
      },
    ]);
  });
});

describe("buildBlogIndexJsonLd", () => {
  it("lista os posts como BlogPosting no índice", () => {
    const posts = [
      makePost({ slug: "a", title: "Primeiro", publishedAt: "2026-12-04" }),
      makePost({ slug: "b", title: "Segundo", publishedAt: "2026-10-14" }),
    ];

    const jsonLd = buildBlogIndexJsonLd(posts, SITE);

    expect(jsonLd["@type"]).toBe("Blog");
    expect(jsonLd.url).toBe(`${SITE}/blog`);
    expect(jsonLd.inLanguage).toBe("pt-BR");
    expect(jsonLd.blogPost).toEqual([
      expect.objectContaining({
        "@type": "BlogPosting",
        headline: "Primeiro",
        url: `${SITE}/blog/a`,
        datePublished: "2026-12-04",
        image: `${SITE}/img/blog/a.jpg`,
      }),
      expect.objectContaining({
        "@type": "BlogPosting",
        headline: "Segundo",
        url: `${SITE}/blog/b`,
        datePublished: "2026-10-14",
        image: `${SITE}/img/blog/b.jpg`,
      }),
    ]);
  });
});

describe("buildWebSiteJsonLd", () => {
  it("aponta o site para a raiz com a marca NFeFácil", () => {
    const jsonLd = buildWebSiteJsonLd(SITE);

    expect(jsonLd["@type"]).toBe("WebSite");
    expect(jsonLd.name).toBe("NFeFácil");
    expect(jsonLd.url).toBe(`${SITE}/`);
    expect(jsonLd.inLanguage).toBe("pt-BR");
  });
});

describe("buildSoftwareApplicationJsonLd", () => {
  it("descreve o emissor web sem inventar preço pago", () => {
    const jsonLd = buildSoftwareApplicationJsonLd(SITE);

    expect(jsonLd["@type"]).toBe("SoftwareApplication");
    expect(jsonLd.name).toBe("NFeFácil");
    expect(jsonLd.applicationCategory).toBe("BusinessApplication");
    expect(jsonLd.operatingSystem).toBe("Web");
    expect(jsonLd.url).toBe(`${SITE}/`);
    expect(jsonLd.offers).toEqual({
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
    });
  });
});

describe("serializeJsonLd", () => {
  it("gera JSON válido e escapa < para não quebrar o script", () => {
    const payload = buildBlogPostingJsonLd(
      makePost({ title: "A < B", description: faker.lorem.sentence(8) }),
      SITE,
    );
    const serialized = serializeJsonLd(payload);

    expect(serialized).not.toContain("<");
    expect(JSON.parse(serialized).headline).toBe("A < B");
  });
});

describe("catálogo publicado", () => {
  it("gera BlogPosting com URL do slug e capa fotográfica para cada post", () => {
    for (const post of listBlogPosts()) {
      const jsonLd = buildBlogPostingJsonLd(post, SITE);
      expect(jsonLd.url).toBe(`${SITE}/blog/${post.slug}`);
      expect(jsonLd.headline).toBe(post.title);
      expect(jsonLd.image).toBe(`${SITE}/img/blog/${post.slug}.jpg`);
    }
  });
});
