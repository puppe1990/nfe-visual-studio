import { createFileRoute } from "@tanstack/react-router";

import { JsonLd } from "../components/blog/JsonLd";
import { LandingCompare } from "../components/landing/LandingCompare";
import { LandingCta } from "../components/landing/LandingCta";
import { LandingFaq } from "../components/landing/LandingFaq";
import { LandingFooter } from "../components/landing/LandingFooter";
import { LandingHeader } from "../components/landing/LandingHeader";
import { LandingHero } from "../components/landing/LandingHero";
import { LandingHowItWorks } from "../components/landing/LandingHowItWorks";
import { LandingIntegrations } from "../components/landing/LandingIntegrations";
import { LandingPageFrame } from "../components/landing/LandingPageFrame";
import { LandingProducts } from "../components/landing/LandingProducts";
import { LandingProofStrip } from "../components/landing/LandingProofStrip";
import { buildSoftwareApplicationJsonLd, buildWebSiteJsonLd } from "../domain/blog-jsonld";
import { absoluteUrl } from "../domain/blog-sitemap";
import { getCurrentUserFn } from "../fns/auth-functions";
import { landingSignedIn } from "../lib/landing-session";
import { OG_IMAGE_URL, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "../lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { property: "og:url", content: SITE_URL },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:image", content: OG_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: absoluteUrl(SITE_URL, "/") }],
  }),
  loader: async () => {
    const me = await getCurrentUserFn();
    return { signedIn: landingSignedIn(me) };
  },
  component: LandingPage,
});

function LandingPage() {
  const { signedIn } = Route.useLoaderData();

  return (
    <LandingPageFrame>
      <JsonLd data={buildWebSiteJsonLd(SITE_URL)} />
      <JsonLd data={buildSoftwareApplicationJsonLd(SITE_URL)} />
      <LandingHeader signedIn={signedIn} />
      <main id="topo">
        <LandingHero signedIn={signedIn} />
        <LandingProofStrip />
        <LandingCompare />
        <LandingProducts />
        <LandingIntegrations />
        <LandingHowItWorks />
        <LandingFaq />
        <LandingCta signedIn={signedIn} />
      </main>
      <LandingFooter />
    </LandingPageFrame>
  );
}
