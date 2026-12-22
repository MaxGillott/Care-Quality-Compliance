import Link from "next/link";
import { notFound } from "next/navigation";
import { headers } from "next/headers";

import { services } from "@/lib/services";
import { pageMetadata, siteUrl, structuredData } from "@/lib/site";
import { Faq } from "@/components/faq";
import { CtaSection } from "@/components/cta-section";
import { PracticePage } from "@/components/service-pages";
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return service
    ? pageMetadata(
        service.title,
        service.intro + " Independent support across England.",
        `/services/${slug}`,
      )
    : {};
}
export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug);
  if (!s) notFound();
  const nonce = (await headers()).get("x-nonce") || undefined;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.description,
    serviceType: s.title,
    areaServed: { "@type": "AdministrativeArea", name: "England" },
    provider: {
      "@type": "Organization",
      name: "Care Quality Compliance",
      ...(siteUrl ? { "@id": `${siteUrl}/#organisation` } : {}),
    },
    ...(siteUrl ? { url: `${siteUrl}/services/${s.slug}` } : {}),
  };
  return (
    <>
      <PracticePage service={s} />
      {s.faqs.length > 0 && (
        <section className="container section split">
          <div>
            <h2>Frequently asked questions</h2>
            <Link href="/services" className="text-link">Explore all services</Link>
          </div>
          <Faq items={s.faqs} />
        </section>
      )}
      <CtaSection service={s.slug} />
      <script
        nonce={nonce}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData(schema) }}
      />
    </>
  );
}
