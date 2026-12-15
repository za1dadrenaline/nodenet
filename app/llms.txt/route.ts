// app/llms.txt/route.ts  ->  /llms.txt
// A plain-text summary of the business for AI crawlers. Cheap to ship, but no major AI search
// provider has confirmed it uses this file, so treat it as a bonus, not the fix.

import { niches } from "@/lib/niches";
import { aboutPath, inr, plans, services, siteConfig } from "@/lib/site";

export const dynamic = "force-static";

const u = (path: string) => new URL(path, siteConfig.url).toString();

export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `${siteConfig.name} (also called ${siteConfig.alternateName}) is an independent web design and development studio in India, run by ${siteConfig.founder}. It builds custom-coded Next.js websites for local businesses: clinics, gyms, restaurants, auto shops and solar companies. It is not affiliated with other organisations named Nodenet (hosting, networking or mesh-network projects).`,
    "",
    "## Services",
    ...services.map(
      (s) =>
        `- [${s.name}](${u(`/services/${s.slug}`)}): ${s.description} ${s.from ? `From ${inr(s.from)}.` : "Custom quote."}`,
    ),
    "",
    "## Pricing",
    ...plans.map(
      (p) => `- ${p.name}, ${inr(p.price)}: ${p.scope}. Delivered in ${p.delivery}; ${p.support}.`,
    ),
    `- Full details: ${u("/pricing")}`,
    "",
    "## Websites by industry",
    ...niches.map((n) => `- [${n.label}](${u(`/websites-for/${n.slug}`)}): ${n.description}`),
    "",
    "## Company",
    `- [About](${u(aboutPath)}): who runs NodeNet and how it works`,
    `- [Projects](${u("/projects")}): websites NodeNet has built`,
    `- [Contact](${u("/contact")}): WhatsApp ${siteConfig.phone}${siteConfig.email ? `, email ${siteConfig.email}` : ""}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
