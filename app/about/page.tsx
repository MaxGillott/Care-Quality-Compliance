import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { values } from "@/lib/services";
import { pageMetadata } from "@/lib/site";
import { CtaSection } from "@/components/cta-section";

export const metadata = pageMetadata(
  "About us",
  "Meet Umar Farooq, Director, Lead Consultant and qualified social worker, and learn about the team at Care Quality Compliance.",
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <section className="page-intro about-intro bleed">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={11} aria-hidden="true" />
            <span aria-current="page">About us</span>
          </nav>
          <h1>Professional by nature.<br />Human at heart.</h1>
          <p className="intro-description">
            Care Quality Compliance brings together professional expertise and
            genuine compassion. We help people, strengthen services and create
            better opportunities across health and social care in England.
          </p>
          <Link href="#director" className="text-link">Meet our director</Link>
        </div>
      </section>
      <section className="container profile section" id="director">
        <div className="profile-heading">
          <h2>Meet our director</h2>
          <div className="portrait">
            <Image
              src="/images/umar-farooq.png"
              alt="Umar Farooq at his desk"
              width={1536}
              height={1024}
              preload
              sizes="(max-width:760px) 90vw, (max-width:1440px) 39vw, 550px"
            />
          </div>
          <h3>Umar Farooq</h3>
          <p>Director &amp; Lead Consultant | Qualified Social Worker</p>
        </div>
        <div className="prose">
          <p className="lead">Expertise in compliance, excellence in care and confidence in leadership</p>
          <p>
            With over 13 years of professional experience across health and social care, I am a qualified social worker and experienced senior leader with extensive expertise in regulatory compliance, statutory safeguarding, strategic leadership and organisational improvement.
          </p>
          <p>
            Throughout my career, I have held senior leadership positions across local authorities, multi-agency safeguarding services, NHS hospital settings and community-based services. This has equipped me with a comprehensive understanding of regulatory frameworks, statutory responsibilities and the strategic and operational complexities of the sector.
          </p>
          <p>
            My specialist expertise encompasses CQC compliance, inspection readiness, complex safeguarding investigations, serious case reviews, governance, quality assurance and risk management. I also bring extensive experience in integrated health and social care, NHS Continuing Healthcare (CHC), commissioning, complex funding arrangements and partnership working with Integrated Care Boards (ICBs).
          </p>
          <p>
            As Director of Care Quality Compliance, I have brought together a highly skilled multidisciplinary team, supported by an extensive network of sector specialists who share my commitment to professional excellence and meaningful improvement.
          </p>
          <p>
            My leadership philosophy is founded on integrity, accountability and the belief that excellence in care extends far beyond regulatory compliance. I am passionate about raising professional standards, empowering organisations and championing the rights, dignity, safety and wellbeing of individuals and families.
          </p>
          <p>
            Through Care Quality Compliance, my vision is to positively influence the sector, strengthen professional practice and ultimately improve lives.
          </p>
          <p className="signoff">Empowering organisations, supporting families, strengthening compliance and improving lives.</p>
        </div>
      </section>
      <section className="section team" id="values">
        <div className="container split">
          <div>
            <h2>What guides our team</h2>
            <p>
              Our social workers, healthcare and medical professionals help families
              understand care decisions and work with providers to improve their services.
            </p>
            <Link href="/services" className="text-link">Explore our services</Link>
          </div>
          <dl className="values">
            {values.map(({ title, text }) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
