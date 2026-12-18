import { siteConfig } from "@/lib/site";
import Link from "next/link";
import { niches } from "@/lib/niches";

const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/Aboutpage" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];


const profile = (host: string) => siteConfig.sameAs.find((u) => u.includes(host));
const github = profile("github.com");
const linkedin = profile("linkedin.com");
const iconClass =
  "w-9 h-9 flex items-center justify-center border border-border rounded-full hover:border-accent transition-colors";



export default function Footer() {
  return (
    <footer className="border-t border-border px-6 pt-16 pb-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <span className="font-heading font-bold text-lg">NodeNet</span>
            <p className="text-text-muted text-sm mt-3 max-w-xs leading-relaxed">
              A premium web agency building high-converting websites for
              small businesses across India.
            </p>
            <div className="flex gap-3 mt-5">
              
                <a href={github}
                aria-label="GitHub"
                className="w-9 h-9 flex items-center justify-center border border-border rounded-full hover:border-accent transition-colors"
              >
                <span className="text-sm">🐙</span>
              </a>
              
                <a href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 flex items-center justify-center border border-border rounded-full hover:border-accent transition-colors"
              >
                <span className="text-sm">in</span>
              </a>
              
                <a href="mailto:khan2710zaid@gmail.com"
                aria-label="Email"
                className="w-9 h-9 flex items-center justify-center border border-border rounded-full hover:border-accent transition-colors"
              >
                <span className="text-sm">✉</span>
              </a>
            </div>
          </div>

{/* inside the grid, after the brand column */}
<div>
  <p className="font-mono text-xs tracking-wide text-text-muted mb-4">NAVIGATION</p>
  <ul className="space-y-2 text-sm">
    {nav.map((l) => (
      <li key={l.href}>
        <Link href={l.href} className="text-text-muted hover:text-accent transition-colors">{l.label}</Link>
      </li>
    ))}
  </ul>
</div>
<div>
  <p className="font-mono text-xs tracking-wide text-text-muted mb-4">INDUSTRIES</p>
  <ul className="space-y-2 text-sm">
    {niches.map((n) => (
      <li key={n.slug}>
        <Link href={`/websites-for/${n.slug}`} className="text-text-muted hover:text-accent transition-colors">{n.label}</Link>
      </li>
    ))}
  </ul>
</div>
   </div>       

        <div className="border-t border-border pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted">
          <span>© 2026 NodeNet. All rights reserved.</span>
          <div className="flex gap-6">

            <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}




