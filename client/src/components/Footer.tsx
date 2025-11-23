import { Link } from "wouter";
import { ExternalLink } from "lucide-react";

export function Footer() {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Sport Units", href: "/sport-units" },
    { label: "Game Categories", href: "/game-categories" },
    { label: "Overview", href: "/overview" },
  ];

  const resourceLinks = [
    { label: "Professional Learning", href: "/resources" },
    { label: "School Sport Unit", href: "https://app.education.nsw.gov.au/sport/", external: true },
  ];

  const governmentLinks = [
    { label: "Accessibility", href: "https://education.nsw.gov.au/about-us/rights-and-accountability/accessibility", external: true },
    { label: "Privacy", href: "https://education.nsw.gov.au/about-us/rights-and-accountability/privacy", external: true },
    { label: "Copyright", href: "https://education.nsw.gov.au/about-us/copyright", external: true },
    { label: "Policy Library", href: "https://education.nsw.gov.au/policy-library", external: true },
  ];

  return (
    <footer className="border-t bg-muted/30 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div>
            <h3 className="font-semibold text-base mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-4">Resources</h3>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                    >
                      {link.label}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-4">NSW Department of Education</h3>
            <ul className="space-y-2">
              {governmentLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} NSW Department of Education. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            These links are provided with the intention of increasing the information available to you.
            The NSW Department of Education has no control over linked websites.
          </p>
        </div>
      </div>
    </footer>
  );
}
