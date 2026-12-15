import { siteConfig } from "@/lib/site";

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
              
                <a href="mailto:khan2710gmail.com"
                aria-label="Email"
                className="w-9 h-9 flex items-center justify-center border border-border rounded-full hover:border-accent transition-colors"
              >
                <span className="text-sm">✉</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-mono text-xs tracking-wide text-text-muted mb-4">
              NAVIGATION
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-text-secondary">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-mono text-xs tracking-wide text-text-muted mb-4">
              SERVICES
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-text-secondary">
              <li>Website Design</li>
              <li>Full-Stack Websites</li>
              <li>Landing Pages</li>
              <li>UI/UX Design</li>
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