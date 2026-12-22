import Image from "next/image";
import Link from "next/link";
import HeroSection from "@/components/ui/hero-section";
import { ServiceGrid } from "@/components/service-grid";
import { CtaSection } from "@/components/cta-section";
import { Reviews } from "@/components/reviews";
import { ServiceWorkbench } from "@/components/service-workbench";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Independent Health & Social Care Consultancy",
  "Support for providers and families across England, from CQC inspection preparation to independent mental capacity assessments and Lasting Power of Attorney support.",
  "/",
);

export default function Home() {
  return (
    <>
      <HeroSection />
      <section className="container intro-editorial-grid" id="our-work">
        <h2>Better care begins with a clearer understanding.</h2>
        <div>
          <p>Care is complex. Our role is to help you see a way through.</p>
          <p>
            We bring social work, healthcare and medical expertise to the
            decisions that shape people’s lives. Our advice is independent
            and grounded in the belief that better services begin with
            understanding people.
          </p>
          <Link href="/about" className="text-link">More about our work</Link>
        </div>
      </section>
      <section className="container home-services" id="services">
        <div className="consultancy-intro">
          <div>
            <h2>How we can help</h2>
            <p>
              Our social workers and healthcare professionals work with care
              providers to prepare for CQC inspections, improve safeguarding
              practice and support their teams.
            </p>
            <p>
              We also help families understand care assessments, review funding
              decisions and plan for the future.
            </p>
            <Link href="/services" className="text-link">View all services</Link>
          </div>
          <div className="consultancy-photo">
            <Image
              src="/images/consultancy.jpg"
              alt="Two professionals discussing care at a meeting"
              width={800}
              height={520}
              sizes="(max-width:760px) 100vw, (max-width:2560px) 48vw, 1230px"
            />
          </div>
        </div>
        <ServiceGrid />
      </section>
      <section className="approach-section bleed" id="find-support">
        <div className="container section approach">
          <div>
            <h2>From complexity<br /> to clarity.</h2>
            <p>Good advice should take you somewhere. Here’s how we turn understanding into meaningful action.</p>
            <Reviews />
          </div>
          <div>
            <p>
              We get to know your service, your people and the challenges you’re facing.
              Together we review practice and records to identify what’s working
              and what needs attention.
            </p>
            <p>
              We turn those priorities into an achievable action plan, with clear
              responsibilities. We work alongside you to strengthen systems,
              develop your team and review progress.
            </p>
          </div>
          <ServiceWorkbench />
        </div>
      </section>
      <section className="container director-intro" id="director">
        <div className="portrait">
          <Image
            src="/images/umar-farooq.png"
            alt="Umar Farooq, Director of Care Quality Compliance"
            width={1536}
            height={1024}
            sizes="(max-width:760px) 90vw, (max-width:1440px) 42vw, 590px"
          />
        </div>
        <div>
          <h2>Meet our director</h2>
          <p className="director-name">Umar Farooq</p>
          <p>
            Umar is a qualified social worker with over 13 years of experience in health and social care.
            He leads our team of specialists in safeguarding, care quality and regulatory compliance.
          </p>
          <Link href="/about#director" className="text-link">More about Umar and our team</Link>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
