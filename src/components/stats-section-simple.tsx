'use client';

import { useState, useEffect, useRef } from 'react';
import { Code, Users, Clock, Award, TrendingUp, Target } from 'lucide-react';
import { InlineStyles } from '@/components/inline-styles';

const stats = [
  {
    id: 1,
    value: 50,
    label: 'Projects Delivered',
    icon: Code,
    suffix: '+',
    description: 'Successfully completed web applications',
  },
  {
    id: 2,
    value: 30,
    label: 'Happy Clients',
    icon: Users,
    suffix: '+',
    description: 'Satisfied customers worldwide',
  },
  {
    id: 3,
    value: 5,
    label: 'Years Experience',
    icon: Clock,
    suffix: '+',
    description: 'Professional development experience',
  },
  {
    id: 4,
    value: 15,
    label: 'Technologies',
    icon: Award,
    suffix: '+',
    description: 'Frameworks and languages mastered',
  },
  {
    id: 5,
    value: 95,
    label: 'Client Satisfaction',
    icon: TrendingUp,
    suffix: '%',
    description: 'Repeat business and referrals',
  },
  {
    id: 6,
    value: 24,
    label: 'Hour Response',
    icon: Target,
    suffix: 'h',
    description: 'Average response time to inquiries',
  },
];

const styles = `
  .st-grid {
    display: grid;
    gap: 1.25rem;
    grid-template-columns: 1fr;
  }
  @media (min-width: 640px) { .st-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .st-grid { grid-template-columns: repeat(3, 1fr); } }

  .st-card {
    text-align: center;
    padding: 1.85rem 1.4rem;
  }

  .st-icon {
    width: 56px; height: 56px; margin: 0 auto 1rem;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: color-mix(in srgb, var(--p-accent) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--p-accent) 22%, transparent);
    color: var(--p-accent);
    transition: transform var(--p-ease), background var(--p-ease);
  }
  .st-card:hover .st-icon {
    transform: scale(1.08);
    background: color-mix(in srgb, var(--p-accent) 18%, transparent);
  }

  .st-value {
    font-size: clamp(2rem, 4vw, 2.6rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    color: var(--p-accent);
    line-height: 1;
    margin-bottom: 0.5rem;
  }

  .st-label {
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--p-text);
    margin-bottom: 0.45rem;
  }

  .st-desc {
    font-size: 0.85rem;
    color: var(--p-muted);
    line-height: 1.6;
  }

  .st-banner {
    margin-top: 2.75rem;
    display: flex;
    justify-content: center;
  }

  .st-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--p-accent);
    background: color-mix(in srgb, var(--p-accent) 10%, transparent);
    border: 1px solid color-mix(in srgb, var(--p-accent) 25%, transparent);
    padding: 0.7rem 1.35rem;
    border-radius: 9999px;
  }

  .st-pill-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--p-green);
    box-shadow: 0 0 8px var(--p-green);
    animation: psPulse 2s ease-in-out infinite;
  }
`;

function AnimatedCounter({
  value,
  suffix = '',
  active,
}: {
  value: number;
  suffix?: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1600;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function StatsSectionSimple() {
  const [active, setActive] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats" className="ps-section" ref={sectionRef}>
      <InlineStyles css={styles} />
      <div className="ps-grid-bg" />
      <div
        className="ps-orb"
        style={{
          width: 360,
          height: 360,
          background: 'radial-gradient(circle, var(--p-orb-2) 0%, transparent 70%)',
          top: '10%',
          left: '-6%',
        }}
      />

      <div className="ps-container">
        <div className="ps-header ps-fade-up">
          <span className="ps-eyebrow">Impact</span>
          <h2 className="ps-heading">Trusted by Growing Teams</h2>
          <p className="ps-subheading">
            Delivery records clients care about — speed, reliability, and results after launch
          </p>
        </div>

        <div className="st-grid">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className="ps-card st-card ps-fade-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="st-icon">
                <stat.icon size={26} />
              </div>
              <div className="st-value">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} active={active} />
              </div>
              <h3 className="st-label">{stat.label}</h3>
              <p className="st-desc">{stat.description}</p>
            </div>
          ))}
        </div>

        <div className="st-banner">
          <div className="st-pill">
            <span className="st-pill-dot" />
            Available for new projects
          </div>
        </div>
      </div>
    </section>
  );
}
