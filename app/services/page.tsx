import { ServiceGrid } from "@/components/service-grid";
import { CtaSection } from "@/components/cta-section";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "How We Can Help",
  "Explore care consultancy, quality and compliance, procurement, training, mental capacity assessments, LPA support and family services in England.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <section className="container section services-directory">
        <h1>Independent support, across England</h1>
        <p className="intro-description">
          Choose a service to see what we can help with and how to get in touch.
        </p>
        <ServiceGrid heading="h2" />
      </section>
      <CtaSection />
    </>
  );
}
