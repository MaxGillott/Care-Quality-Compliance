import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import type { Service } from "@/lib/services";
import { familyConcerns } from "@/lib/practice-tools";
import { Button } from "@/components/ui/button";
import { ConsultancyFinder, TrainingPlanner } from "@/components/service-workbench";
import {
  AssessmentOutline, CourseCatalogue, EvidenceExplorer, TenderJourney,
} from "@/components/service-explorers";
import { UrgentHelp } from "@/components/urgent-help";

function FamilyQuestions() {
  return (
    <div className="split">
      <div>
        <h2>What’s worrying you?</h2>
        <p>Start with the question that’s closest to your situation.</p>
        <p>
          Please keep medical records, diagnoses and identifying details about
          someone else out of your enquiry. We’ll agree a secure way to discuss
          sensitive information if needed.
        </p>
        <UrgentHelp />
      </div>
      <div className="concern-accordion">
        {familyConcerns.map((concern, i) => (
          <details key={concern.question} open={i === 0}>
            <summary>
              {concern.question}
              <Plus size={21} aria-hidden="true" />
            </summary>
            <div>
              <p>{concern.intro}</p>
              <p>{concern.help}</p>
              <ul className="plain-list">
                {concern.topics.map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

function ServiceTools({ slug }: { slug: string }) {
  switch (slug) {
    case "care-provider-consultancy":
      return <><h2>What needs to work better?</h2><ConsultancyFinder /></>;
    case "quality-and-compliance":
      return <><h2>What would you like us to review?</h2><EvidenceExplorer /></>;
    case "procurement-and-contracts":
      return <><h2>Where are you in the tender process?</h2><TenderJourney /></>;
    case "training-and-development":
      return (
        <>
          <div id="course-catalogue">
            <h2>Explore training topics</h2>
            <CourseCatalogue />
          </div>
          <div id="training-planner">
            <h2>Plan your team’s training</h2>
            <TrainingPlanner />
            <p>This catalogue is not presented as accredited training. We’ll confirm delivery, group size, fees and any attendance documentation in your proposal.</p>
          </div>
        </>
      );
    case "independent-assessments":
      return <><h2>What is the assessment for?</h2><AssessmentOutline /></>;
    case "family-support":
      return <FamilyQuestions />;
  }
}

function SpecialistSupport({ service }: { service: Service }) {
  const capacity = service.slug === "mental-capacity-assessments";
  return (
    <section className="section specialist-support">
      <div className="container split">
        <div>
          <h2>Why choose us?</h2>
          <p>
            Our team draws on experience in social work, statutory safeguarding,
            mental capacity and complex decision-making to offer reliable,
            independent and responsive support tailored to your needs.
          </p>
          <p>
            We work with you to protect your rights, promote independence and
            give you peace of mind.
          </p>
        </div>
        <div>
          <h2>{capacity ? "Making an LPA" : "Assessing mental capacity"}</h2>
          <p>{capacity
            ? "If you’re making a Lasting Power of Attorney, we can also help with the forms and registration."
            : "We can assess a person’s capacity to make a particular decision, including the decision to make an LPA."}</p>
          <Link className="text-link" href={capacity ? "/services/lasting-power-of-attorney" : "/services/mental-capacity-assessments"}>
            {capacity ? "Lasting Power of Attorney support" : "Independent mental capacity assessments"}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PracticePage({ service }: { service: Service }) {
  const isTraining = service.slug === "training-and-development";
  const isFamily = service.slug === "family-support";
  const isSpecialist = Boolean(service.closing);
  return (
    <>
      <section className="service-opening bleed">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link href="/services">How we can help</Link>
          </nav>
          <div className="service-heading">
            <div>
              <h1>{service.title}</h1>
              <p>{service.description}</p>
              {isSpecialist && <p>{service.audience}</p>}
              <Button asChild>
                <Link href={isTraining ? "#course-catalogue" : `/contact?service=${service.slug}`}>
                  {isTraining ? "Find a training topic" : isFamily ? "Talk to someone who understands" : "Discuss your requirements"}
                </Link>
              </Button>
            </div>
            {service.image ? (
              <Image src={service.image} alt={service.imageAlt ?? ""} width={800} height={560} preload sizes="(max-width:760px) 90vw, 42vw" />
            ) : (
              <div className="service-scope">
                <h2>{isSpecialist ? "Our specialist services" : isTraining ? "Who we train" : "What we cover"}</h2>
                {!isTraining && (
                  <ul className="plain-list">
                    {service.items.map(item => <li key={item}>{item}</li>)}
                  </ul>
                )}
                {isTraining && <p>{service.audience}</p>}
                {service.closing && <p>{service.closing}</p>}
                {service.slug === "independent-assessments" && (
                  <Link href="/services/mental-capacity-assessments" className="text-link">Explore mental capacity assessments</Link>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
      {isSpecialist ? <SpecialistSupport service={service} /> : (
        <>
          <section className="container section service-tools">
            <ServiceTools slug={service.slug} />
          </section>
          <section className="section service-outcomes">
            <div className="container split">
              <div>
                <h2>{service.image ? "What we cover" : "How we can help"}</h2>
                {service.image ? (
                  <ul className="plain-list">
                    {service.items.map(item => <li key={item}>{item}</li>)}
                  </ul>
                ) : !isTraining && <p>{service.audience}</p>}
                {isTraining && <p>We’ll work with you to agree the right format for your team and the situations they face in practice.</p>}
                {isFamily && <Link className="text-link" href="/services/lasting-power-of-attorney">Get help with a Lasting Power of Attorney</Link>}
              </div>
              <div className="outcomes">
                {service.outcomes.map(({title, text}) => (
                  <div key={title}><h3>{title}</h3><p>{text}</p></div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
