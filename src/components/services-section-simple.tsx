'use client';

import { Code, Database, Globe, Smartphone, Cloud, Shield } from 'lucide-react';
import { InlineStyles } from '@/components/inline-styles';

const services = [
  {
    id: 1,
    title: 'Full-Stack Web Development',
    description:
      'From idea to live product: clean architecture, polished UI, and a launch plan your team can trust.',
    icon: Code,
    features: ['React/Next.js', 'Node.js/Express', 'REST APIs', 'Database Design'],
    pricing: 'From $5,000',
  },
  {
    id: 2,
    title: 'E-Commerce Solutions',
    description:
      'Stores built to sell — payments, inventory, and checkout flows that reduce drop-offs.',
    icon: Globe,
    features: ['Payment Integration', 'Inventory Systems', 'User Analytics', 'Mobile Responsive'],
    pricing: 'From $8,000',
  },
  {
    id: 3,
    title: 'Mobile App Development',
    description:
      'PWAs and mobile-first apps that feel native, work offline, and keep users coming back.',
    icon: Smartphone,
    features: ['PWA Development', 'Mobile Optimization', 'Offline Support', 'App Store Ready'],
    pricing: 'From $6,000',
  },
  {
    id: 4,
    title: 'Database Architecture',
    description:
      'Solid data foundations so your product stays fast, accurate, and ready to grow.',
    icon: Database,
    features: ['Schema Design', 'Performance Optimization', 'Data Migration', 'Backup Solutions'],
    pricing: 'From $3,000',
  },
  {
    id: 5,
    title: 'Cloud Deployment',
    description:
      'Secure hosting, CI/CD, and monitoring so releases are predictable — not stressful.',
    icon: Cloud,
    features: ['AWS/Azure Setup', 'CI/CD Pipelines', 'Load Balancing', 'Security Hardening'],
    pricing: 'From $2,000',
  },
  {
    id: 6,
    title: 'Security & Performance',
    description:
      'Find bottlenecks and risks early. Ship faster pages and a safer product for your users.',
    icon: Shield,
    features: ['Security Audits', 'Performance Testing', 'Code Review', 'Optimization'],
    pricing: 'From $1,500',
  },
];

const styles = `
  .sv-grid {
    display: grid;
    gap: 1.25rem;
    grid-template-columns: 1fr;
  }
  @media (min-width: 700px) { .sv-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1040px) { .sv-grid { grid-template-columns: repeat(3, 1fr); } }

  .sv-card { display: flex; flex-direction: column; height: 100%; }

  .sv-icon {
    width: 52px; height: 52px; margin-bottom: 1.25rem;
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    background: color-mix(in srgb, var(--p-accent) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--p-accent) 22%, transparent);
    color: var(--p-accent);
    transition: transform var(--p-ease), background var(--p-ease);
  }
  .sv-card:hover .sv-icon {
    transform: scale(1.06);
    background: color-mix(in srgb, var(--p-accent) 18%, transparent);
  }

  .sv-title {
    font-size: 1.15rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--p-text);
    margin-bottom: 0.75rem;
  }

  .sv-desc {
    font-size: 0.9rem;
    line-height: 1.7;
    color: var(--p-muted);
    margin-bottom: 1.25rem;
    flex: 1;
  }

  .sv-features {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    margin-bottom: 1.35rem;
  }

  .sv-feature {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    font-size: 0.82rem;
    color: var(--p-muted);
  }

  .sv-feature::before {
    content: '';
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--p-accent);
    flex-shrink: 0;
  }

  .sv-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.1rem;
    border-top: 1px solid var(--p-border);
    margin-top: auto;
  }

  .sv-price {
    font-size: 0.88rem;
    font-weight: 700;
    color: var(--p-accent);
  }

  .sv-cta {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--p-muted);
    text-decoration: none;
    transition: color var(--p-ease);
  }
  .sv-cta:hover { color: var(--p-accent); }

  .sv-banner {
    margin-top: 3rem;
    text-align: center;
    padding: clamp(1.75rem, 4vw, 2.5rem);
    background: linear-gradient(
      135deg,
      color-mix(in srgb, var(--p-accent) 12%, transparent),
      color-mix(in srgb, var(--p-accent-2) 10%, transparent)
    );
    border: 1px solid color-mix(in srgb, var(--p-accent) 25%, transparent);
    border-radius: var(--p-radius);
  }

  .sv-banner h3 {
    font-size: clamp(1.35rem, 3vw, 1.75rem);
    font-weight: 700;
    color: var(--p-text);
    margin-bottom: 0.75rem;
  }

  .sv-banner p {
    color: var(--p-muted);
    max-width: 52ch;
    margin: 0 auto 1.5rem;
    line-height: 1.7;
  }
`;

export function ServicesSectionSimple() {
  return (
    <section id="services" className="ps-section">
      <InlineStyles css={styles} />
      <div className="ps-grid-bg" />
      <div
        className="ps-orb"
        style={{
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, var(--p-orb-1) 0%, transparent 70%)',
          top: '-8%',
          right: '-8%',
        }}
      />

      <div className="ps-container">
        <div className="ps-header ps-fade-up">
          <span className="ps-eyebrow">Services</span>
          <h2 className="ps-heading">How I Can Help Your Business</h2>
          <p className="ps-subheading">
            Transparent scopes and pricing so you know exactly what you&apos;re investing in
          </p>
        </div>

        <div className="sv-grid">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="ps-card sv-card ps-fade-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="sv-icon">
                <service.icon size={24} />
              </div>
              <h3 className="sv-title">{service.title}</h3>
              <p className="sv-desc">{service.description}</p>
              <ul className="sv-features">
                {service.features.map((feature) => (
                  <li key={feature} className="sv-feature">
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="sv-footer">
                <span className="sv-price">{service.pricing}</span>
                <a href="#contact" className="sv-cta">
                  Get Quote →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="sv-banner ps-fade-up">
          <h3>Not sure which package fits?</h3>
          <p>
            Tell me your goal and timeline — I&apos;ll recommend the leanest path that gets you
            live without wasted spend.
          </p>
          <a href="#contact" className="btn btn-primary">
            Book a Free 15-min Call
          </a>
        </div>
      </div>
    </section>
  );
}
