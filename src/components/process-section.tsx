'use client';

import { MessageSquare, Compass, Code2, Rocket } from 'lucide-react';
import { InlineStyles } from '@/components/inline-styles';

const steps = [
  {
    num: '01',
    title: 'Consultation',
    description:
      'We discuss your goals, audience, and timeline — so we align on what success looks like before writing a single line of code.',
    icon: MessageSquare,
  },
  {
    num: '02',
    title: 'Planning & Architecture',
    description:
      'I map out the pages, user flows, database schema, and milestones with transparent scope and clear deliverables.',
    icon: Compass,
  },
  {
    num: '03',
    title: 'Design & Build',
    description:
      'Clean, fast frontend and rock-solid backend built in weekly increments, with live preview links you can test anytime.',
    icon: Code2,
  },
  {
    num: '04',
    title: 'Launch & Support',
    description:
      'Smooth deployment, performance checks, handover documentation, and ongoing support so your product keeps growing.',
    icon: Rocket,
  },
];

const styles = `
  .pr-grid {
    display: grid;
    gap: 1.25rem;
    grid-template-columns: 1fr;
  }
  @media (min-width: 640px) { .pr-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .pr-grid { grid-template-columns: repeat(4, 1fr); } }

  .pr-card {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 1.85rem 1.5rem;
    height: 100%;
  }

  .pr-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.35rem;
  }

  .pr-num {
    font-family: var(--font-display);
    font-size: 2rem;
    font-weight: 800;
    line-height: 1;
    color: var(--p-accent);
    letter-spacing: -0.02em;
  }

  .pr-icon {
    width: 44px;
    height: 44px;
    border-radius: 0 12px 0 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: color-mix(in srgb, var(--p-green) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--p-green) 26%, transparent);
    color: var(--p-green);
    transition: transform var(--p-ease), background var(--p-ease);
  }

  .pr-card:hover .pr-icon {
    transform: scale(1.08);
    background: color-mix(in srgb, var(--p-green) 18%, transparent);
  }

  .pr-title {
    font-family: var(--font-display);
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--p-text);
    margin-bottom: 0.65rem;
    letter-spacing: -0.01em;
  }

  .pr-desc {
    font-size: 0.875rem;
    line-height: 1.7;
    color: var(--p-muted);
  }
`;

export function ProcessSection() {
  return (
    <section id="process" className="ps-section">
      <InlineStyles css={styles} />
      <div className="ps-grid-bg" />
      <div
        className="ps-orb"
        style={{
          width: 380,
          height: 380,
          background: 'radial-gradient(circle, var(--p-orb-2) 0%, transparent 70%)',
          bottom: '-10%',
          right: '-6%',
        }}
      />

      <div className="ps-container">
        <div className="ps-header ps-fade-up">
          <span className="ps-eyebrow">Process</span>
          <h2 className="ps-heading">How We Create Together</h2>
          <p className="ps-subheading">
            A clear, collaborative four-step workflow that takes your idea from conversation to live
            product
          </p>
        </div>

        <div className="pr-grid">
          {steps.map((step, index) => (
            <article
              key={step.num}
              className="ps-card pr-card ps-fade-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="pr-top">
                <span className="pr-num">{step.num}</span>
                <div className="pr-icon">
                  <step.icon size={20} />
                </div>
              </div>
              <h3 className="pr-title">{step.title}</h3>
              <p className="pr-desc">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
