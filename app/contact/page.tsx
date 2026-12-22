import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { UrgentHelp } from "@/components/urgent-help";
import { EnquiryForm } from "@/components/enquiry-form";
import { pageMetadata } from "@/lib/site";
import { enquiryOutline } from "@/lib/interactive-services";
export const metadata = pageMetadata(
  "Contact us",
  "Speak to Care Quality Compliance about consultancy, quality and compliance, procurement, training, assessments or family support. Start a no-obligation conversation.",
  "/contact",
);
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const single = (key: string) =>
    typeof query[key] === "string" ? query[key] : undefined;
  const params = {
    service: single("service"),
    intent: single("intent"),
    topics: single("topics"),
    team: single("team"),
    focus: single("focus"),
    area: single("area"),
    stage: single("stage"),
    purpose: single("purpose"),
  };
  return (
    <>
      <section className="contact-section section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={11} />
            <span aria-current="page">Contact</span>
          </nav>
          <div className="contact-grid">
            <div className="contact-copy">
              <h1>
                {params.intent === "consultation"
                  ? "Request a consultation"
                  : "Tell us what you need."}
              </h1>
              <p>
                Whether you’re strengthening a care service, exploring a new
                opportunity or looking for support for someone you love, we’d
                like to hear from you.
              </p>
              <p>We’ll discuss your needs before agreeing any work.</p>
              <UrgentHelp />
            </div>
            <EnquiryForm
              initialService={params.service}
              initialMessage={enquiryOutline(params)}
              consultation={params.intent === "consultation"}
            />
          </div>
        </div>
      </section>
    </>
  );
}
