import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaSection({ service }: { service?: string }) {
  const contact = service ? `/contact?service=${service}` : "/contact";
  return (
    <section className="closing-section bleed">
      <div className="container">
        <div className="closing-top">
          <span>Your next step starts with a conversation</span>
          <span>Independent support, across England</span>
        </div>
        <div className="closing-main">
          <h2>Let’s make<br />care better.</h2>
          <div>
            <p>Tell us what’s on your mind. We’ll listen and find a practical way forward together.</p>
            <Button asChild variant="light">
              <Link href={contact}>{service ? "Contact our specialist team" : "Start a conversation"}</Link>
            </Button>
            {!service && (
              <Link href="/contact?intent=consultation" className="text-link">
                Or request a consultation
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
