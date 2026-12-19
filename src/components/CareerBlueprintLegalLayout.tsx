import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import '../pages/CareerBlueprint.css';

interface CareerBlueprintLegalLayoutProps {
  title: string;
  eyebrow: string;
  children: ReactNode;
}

const LEGAL_LINKS = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-of-service', label: 'Terms of Service' },
  { href: '/refund-policy', label: 'Refund & Cancellation Policy' },
  { href: '/contact-support', label: 'Contact Support' },
];

export function CareerBlueprintLegalLayout({
  title,
  eyebrow,
  children,
}: CareerBlueprintLegalLayoutProps) {
  return (
    <div className="cb-site cb-legal-site">
      <header className="cb-header">
        <div className="cb-container cb-header-inner">
          <a className="cb-brand" href="/" aria-label="Growth Adda home">
            <img
              className="cb-brand-icon"
              src="/assets/career-blueprint/growth-adda-icon.png"
              alt=""
            />
            <img
              className="cb-brand-logo"
              src="/assets/career-blueprint/growth-adda-logo-light.svg"
              alt="Growth Adda"
            />
          </a>
          <a className="cb-legal-back" href="/">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to the guide
          </a>
        </div>
      </header>

      <main className="cb-container cb-legal-main">
        <article className="cb-legal-card">
          <span className="cb-section-kicker">{eyebrow}</span>
          <h1>{title}</h1>
          <div className="cb-legal-content">{children}</div>
        </article>
      </main>

      <footer className="cb-footer">
        <div className="cb-container cb-footer-inner cb-legal-footer-inner">
          <div className="cb-brand">
            <img
              className="cb-brand-icon"
              src="/assets/career-blueprint/growth-adda-icon.png"
              alt=""
            />
            <img
              className="cb-brand-logo"
              src="/assets/career-blueprint/growth-adda-logo-light.svg"
              alt="Growth Adda"
            />
          </div>
          <nav className="cb-footer-links" aria-label="Legal and support links">
            {LEGAL_LINKS.map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <p>© 2026 Growth Adda. Career guidance, made practical.</p>
        </div>
      </footer>
    </div>
  );
}
