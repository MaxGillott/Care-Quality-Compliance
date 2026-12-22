"use client";
import Link from "next/link";
import { useState } from "react";
import { Check, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  consultancyPaths,
  trainingTopics,
  trainingTeams,
} from "@/lib/interactive-services";

export function ConsultancyFinder() {
  const [selected, setSelected] = useState(0);
  const path = consultancyPaths[selected];
  return (
    <div className="finder-layout">
      <div className="finder-question">
        <h3>What’s on your mind?</h3>
        <p>Choose the situation that feels closest to yours.</p>
        <div
          className="finder-choices"
          role="group"
          aria-label="Your consultancy priority"
        >
          {consultancyPaths.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={selected === i}
              className={selected === i ? "is-selected" : ""}
              onClick={() => setSelected(i)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <p className="tool-footnote">
          These suggestions can help you prepare for a conversation with us.
        </p>
      </div>
      <div className="finder-result" aria-live="polite" aria-atomic="true">
        <h4>{path.title}</h4>
        <p>{path.intro}</p>
        <ol>
          {path.steps.map((step) => (
            <li key={step}>
              {step}
            </li>
          ))}
        </ol>
        <div className="finder-outcome">
          <p>{path.outcome}</p>
        </div>
        <Link
          className="text-link"
          href={`/contact?service=care-provider-consultancy&focus=${path.id}`}
        >
          Talk through this with us{" "}
        </Link>
      </div>
    </div>
  );
}

export function TrainingPlanner() {
  const [selected, setSelected] = useState<string[]>([]);
  const [team, setTeam] = useState<string>(trainingTeams[0]);
  function toggle(id: string) {
    setSelected((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : previous.length < 4
          ? [...previous, id]
          : previous,
    );
  }
  const plan = selected.map((id) => trainingTopics.find((t) => t.id === id)!);
  const query = new URLSearchParams({
    service: "training-and-development",
    team,
    topics: selected.join(","),
  });
  return (
    <div className="training-layout">
      <div className="training-options">
        <h3>What would help your team?</h3>
        <p>Choose up to four priorities. We’ll tailor the detail together.</p>
        <div className="team-selector">
          <label htmlFor="training-team">Who is the training for?</label>
          <select
            id="training-team"
            value={team}
            onChange={(e) => setTeam(e.target.value)}
          >
            {trainingTeams.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div
          className="topic-options"
          role="group"
          aria-label="Training priorities"
        >
          {trainingTopics.map((topic) => {
            const active = selected.includes(topic.id);
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => toggle(topic.id)}
                aria-pressed={active}
                disabled={!active && selected.length === 4}
                className={active ? "selected" : ""}
              >
                <span>{topic.label}</span>
                {active ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Plus size={16} aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
        <p className="tool-footnote">
          We’ll agree course content and delivery with you.
        </p>
      </div>
      <div className="learning-outline">
        <div className="outline-heading">
          <span>Your training plan</span>
          <span aria-live="polite">
            {selected.length} of 4 selected
          </span>
        </div>
        <div className="outline-team">
          For your <strong>{team.toLowerCase()}</strong>
        </div>
        {plan.length ? (
          <ol className="selected-topics">
            {plan.map((t) => (
              <li key={t.id}>
                <div>
                  <strong>{t.label}</strong>
                  <p>{t.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(t.id)}
                  aria-label={`Remove ${t.label}`}
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <div className="empty-outline">
            <span>Select a topic to start your outline.</span>
          </div>
        )}
        <div className="outline-footer">
          {plan.length ? (
            <>
              <Button asChild className="training-enquire">
                <Link href={`/contact?${query.toString()}`}>
                  Discuss this training plan{" "}
                </Link>
              </Button>
              <button
                type="button"
                className="clear-outline"
                onClick={() => setSelected([])}
              >
                Clear selection
              </button>
            </>
          ) : (
            <p>We’ll include your choices in your enquiry.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function ServiceWorkbench() {
  const [active, setActive] = useState<"consultancy" | "training" | null>(null);
  return (
    <div className="workbench">
      <div className="workbench-tabs" role="group" aria-label="Choose a support tool">
        <button type="button" aria-expanded={active === "consultancy"} aria-controls="consultancy-tool"
          onClick={() => setActive(active === "consultancy" ? null : "consultancy")}>
          Strengthen my service <Plus size={18} aria-hidden="true" />
        </button>
        <button type="button" aria-expanded={active === "training"} aria-controls="training-tool"
          onClick={() => setActive(active === "training" ? null : "training")}>
          Develop my team <Plus size={18} aria-hidden="true" />
        </button>
      </div>
      <div id="consultancy-tool" hidden={active !== "consultancy"}>
        <ConsultancyFinder />
      </div>
      <div id="training-tool" hidden={active !== "training"}>
        <TrainingPlanner />
      </div>
    </div>
  );
}
