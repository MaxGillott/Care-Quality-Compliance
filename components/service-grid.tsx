import Link from "next/link";
import { services } from "@/lib/services";

export function ServiceGrid({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  const groups = [
    { title: "For care providers", items: services.filter(s => s.group === "providers") },
    { title: "For individuals and families", items: services.filter(s => s.group === "individuals") },
  ];
  const rows = 1 + Math.max(...groups.map(group => group.items.length));
  return (
    <div className="service-directory" style={{ "--directory-rows": rows } as React.CSSProperties}>
      {groups.map(({title, items}) => (
        <div key={title}>
          <Heading>{title}</Heading>
          <ul>
            {items.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`}>
                  <span>{service.shortTitle}</span>
                  <p>{service.intro}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
