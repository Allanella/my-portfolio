'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Mail, Github, Linkedin, MapPin } from 'lucide-react';
import { InlineStyles } from '@/components/inline-styles';

const roles = [
  'Full-Stack Developer',
  'Java & Spring Boot Engineer',
  'React & Next.js Builder',
];

const stats = [
  { value: '5+', label: 'Years experience' },
  { value: '50+', label: 'Projects delivered' },
  { value: '95%', label: 'Client satisfaction' },
];

const socials = [
  { name: 'GitHub', href: 'https://github.com/Allanella', icon: Github },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/allan-baliddawa-828771286/',
    icon: Linkedin,
  },
  { name: 'Email', href: 'mailto:allanbaliddawa@gmail.com', icon: Mail },
];

const styles = `
  .hx {
    position: relative;
    min-height: 100svh;
    display: flex;
    align-items: center;
    background: var(--p-bg);
    overflow: hidden;
    font-family: var(--font-body);
    color: var(--p-text);
    transition: background-color 0.35s ease, color 0.35s ease;
  }

  .hx::before {
    content: '';
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 70% 60% at 70% 40%, var(--p-orb-1) 0%, transparent 70%),
      radial-gradient(ellipse 50% 40% at 15% 85%, var(--p-orb-2) 0%, transparent 60%);
    pointer-events: none;
  }

  .hx-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(var(--p-grid-line) 1px, transparent 1px),
      linear-gradient(90deg, var(--p-grid-line) 1px, transparent 1px);
    background-size: 72px 72px;
    mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 75%);
    -webkit-mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 75%);
    pointer-events: none;
  }

  .hx-orb {
    position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none;
    animation: hxDrift var(--dur, 18s) ease-in-out infinite alternate;
  }
  .hx-orb-1 { width: 420px; height: 420px; top: -10%; right: -5%; --dur: 20s;
    background: radial-gradient(circle, var(--p-orb-1) 0%, transparent 70%); }
  .hx-orb-2 { width: 320px; height: 320px; bottom: 5%; left: -8%; --dur: 15s; animation-delay: -7s;
    background: radial-gradient(circle, var(--p-orb-2) 0%, transparent 70%); }
  .hx-orb-3 { width: 220px; height: 220px; top: 45%; left: 40%; --dur: 12s; animation-delay: -4s;
    background: radial-gradient(circle, var(--p-orb-3) 0%, transparent 70%); }

  @keyframes hxDrift {
    from { transform: translate(0,0) scale(1); }
    to   { transform: translate(30px,-20px) scale(1.08); }
  }

  .hx-container {
    position: relative; z-index: 1; width: 100%; max-width: 1160px;
    margin: 0 auto; padding: 6rem 1.5rem 4rem;
  }
  @media (min-width: 768px) { .hx-container { padding: 7rem 2.5rem 5rem; } }

  .hx-inner { display: flex; flex-direction: column; align-items: center; gap: 3rem; }
  @media (min-width: 1024px) { .hx-inner { flex-direction: row; gap: 4.5rem; } }

  .hx-text {
    flex: 1; text-align: center; order: 2;
    animation: hxUp 0.8s cubic-bezier(0.22,1,0.36,1) both;
  }
  @media (min-width: 1024px) { .hx-text { text-align: left; order: 1; } }
  @keyframes hxUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }

  .hx-avail {
    display: inline-flex; align-items: center; gap: 0.55rem;
    font-size: 0.75rem; font-weight: 600; letter-spacing: 0.04em;
    color: var(--p-green); background: color-mix(in srgb, var(--p-green) 10%, transparent);
    border: 1px solid color-mix(in srgb, var(--p-green) 24%, transparent);
    padding: 0.4rem 0.95rem; border-radius: 9999px; margin-bottom: 1.5rem;
  }
  .hx-avail-dot {
    width: 7px; height: 7px; border-radius: 50%; background: var(--p-green);
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--p-green) 55%, transparent);
    animation: hxPing 2s ease-out infinite;
  }
  @keyframes hxPing {
    0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--p-green) 55%, transparent); }
    100% { box-shadow: 0 0 0 9px transparent; }
  }

  .hx-hello { font-size: 1rem; color: var(--p-muted); margin-bottom: 0.4rem; font-weight: 500; }

  .hx-name {
    font-family: var(--font-display);
    font-size: clamp(2.5rem, 6.2vw, 4.5rem); font-weight: 800; line-height: 1.02;
    letter-spacing: -0.02em; text-transform: uppercase; margin: 0 0 1rem;
    color: var(--p-text);
  }
  .hx-name-accent {
    color: var(--p-green);
  }

  .hx-role-line {
    font-size: clamp(1.1rem, 2.4vw, 1.5rem); font-weight: 500; color: var(--p-muted);
    margin-bottom: 1.25rem; min-height: 2rem; display: flex; align-items: center;
    justify-content: center; gap: 0.5rem;
  }
  @media (min-width: 1024px) { .hx-role-line { justify-content: flex-start; } }
  .hx-role {
    color: var(--p-accent-bright); display: inline-block;
    animation: hxRole 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }
  @keyframes hxRole { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  .hx-caret {
    width: 2px; height: 1.2em; background: var(--p-accent); animation: hxBlink 1s steps(1) infinite;
  }
  @keyframes hxBlink { 50% { opacity: 0; } }

  .hx-sub {
    font-size: clamp(0.95rem, 1.5vw, 1.05rem); line-height: 1.8; color: var(--p-muted);
    max-width: 54ch; margin: 0 auto 1.75rem;
  }
  @media (min-width: 1024px) { .hx-sub { margin-left: 0; } }

  .hx-loc {
    display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.8rem;
    color: var(--p-dim); margin-bottom: 1.75rem;
  }

  .hx-cta { display: flex; flex-direction: column; gap: 0.875rem; margin-bottom: 2rem; }
  @media (min-width: 480px) { .hx-cta { flex-direction: row; flex-wrap: wrap; justify-content: center; } }
  @media (min-width: 1024px) { .hx-cta { justify-content: flex-start; } }

  .hx-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
    font-family: inherit; font-size: 0.9rem; font-weight: 600; padding: 0.85rem 1.85rem;
    border-radius: 9999px; border: 1px solid transparent; text-decoration: none;
    white-space: nowrap; position: relative; overflow: hidden;
    transition: transform var(--p-ease), box-shadow var(--p-ease), background var(--p-ease),
                border-color var(--p-ease), color var(--p-ease);
  }
  .hx-btn:active { transform: scale(0.97); }
  .hx-btn:focus-visible { outline: 2px solid var(--p-accent-bright); outline-offset: 3px; }
  .hx-btn svg { transition: transform var(--p-ease); }
  .hx-btn:hover svg.hx-arrow { transform: translateX(4px); }

  .hx-btn-primary {
    background: var(--p-accent);
    color: var(--p-accent-ink);
    border-radius: var(--p-cta-radius);
  }
  .hx-btn-primary::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.22), transparent 60%);
    opacity: 0; transition: opacity var(--p-ease);
  }
  .hx-btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px color-mix(in srgb, var(--p-accent) 36%, transparent);
  }
  .hx-btn-primary:hover::after { opacity: 1; }

  .hx-btn-outline {
    background: var(--p-surface); color: var(--p-text); border-color: var(--p-border);
    border-radius: var(--p-cta-radius);
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  }
  .hx-btn-outline:hover {
    transform: translateY(-2px); border-color: var(--p-border-hover);
    background: var(--p-surface-strong); box-shadow: var(--p-shadow);
  }

  .hx-foot {
    display: flex; flex-direction: column; gap: 1.75rem; align-items: center;
    padding-top: 1.75rem; border-top: 1px solid var(--p-border);
  }
  @media (min-width: 640px) { .hx-foot { flex-direction: row; justify-content: space-between; } }

  .hx-socials { display: flex; gap: 0.6rem; }
  .hx-social {
    width: 42px; height: 42px; border-radius: 50%; display: flex; align-items: center;
    justify-content: center; color: var(--p-muted); background: var(--p-surface);
    border: 1px solid var(--p-border); transition: all var(--p-ease);
  }
  .hx-social:hover {
    color: var(--p-text); border-color: var(--p-border-hover); transform: translateY(-3px);
    background: color-mix(in srgb, var(--p-accent) 14%, transparent);
    box-shadow: 0 8px 20px color-mix(in srgb, var(--p-accent) 22%, transparent);
  }
  .hx-social:focus-visible { outline: 2px solid var(--p-accent-bright); outline-offset: 2px; }

  .hx-stats { display: flex; gap: 0; flex-wrap: wrap; justify-content: center; }
  @media (min-width: 1024px) { .hx-stats { justify-content: flex-start; } }
  .hx-stat {
    padding: 0 1.4rem;
    border-right: 1px solid var(--p-border);
  }
  .hx-stat:first-child { padding-left: 0; }
  .hx-stat:last-child { border-right: none; padding-right: 0; }
  .hx-stat-value {
    font-family: var(--font-display);
    font-size: 1.85rem; font-weight: 700; letter-spacing: -0.02em;
    color: var(--p-accent); line-height: 1;
  }
  .hx-stat-label { font-size: 0.74rem; color: var(--p-muted); margin-top: 0.35rem; }

  /* Rotating circular "Let's Chat" badge (Colourchrome-inspired) */
  .hx-chat-badge {
    position: absolute;
    bottom: -24px;
    right: -24px;
    z-index: 4;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    background: var(--p-bg-elevated);
    border: 1px solid color-mix(in srgb, var(--p-accent) 40%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    color: var(--p-accent);
    box-shadow: var(--p-shadow);
    transition: transform var(--p-ease), border-color var(--p-ease);
  }
  .hx-chat-badge:hover {
    transform: scale(1.07);
    border-color: var(--p-accent);
  }
  .hx-chat-ring {
    position: absolute;
    inset: 4px;
    animation: hxSpin 14s linear infinite;
  }
  .hx-chat-ring text {
    fill: var(--p-accent);
    font-family: var(--font-display);
    font-size: 9.5px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  .hx-chat-center {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: var(--p-accent);
    color: var(--p-accent-ink);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  @keyframes hxSpin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @media (max-width: 480px) {
    .hx-chat-badge { width: 82px; height: 82px; bottom: -16px; right: -10px; }
  }

  .hx-image-col {
    flex-shrink: 0; order: 1; display: flex; justify-content: center; position: relative;
    animation: hxUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.15s both;
  }
  @media (min-width: 1024px) { .hx-image-col { order: 2; } }

  .hx-frame {
    position: relative; width: clamp(180px, 32vw, 300px); aspect-ratio: 1;
    border-radius: 32px; animation: hxFloat 6s ease-in-out infinite;
  }
  @keyframes hxFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
  .hx-frame::before {
    content: ''; position: absolute; inset: -2px; border-radius: 34px; z-index: -1;
    background: linear-gradient(135deg, color-mix(in srgb, var(--p-accent) 60%, transparent), color-mix(in srgb, var(--p-accent-2) 35%, transparent), transparent 65%);
  }
  .hx-frame::after {
    content: ''; position: absolute; inset: 0; border-radius: 32px; z-index: 2; pointer-events: none;
    box-shadow: 0 0 0 1px var(--p-border) inset, var(--p-shadow);
  }
  .hx-frame img { border-radius: 32px; object-fit: cover; transition: transform 0.5s cubic-bezier(0.4,0,0.2,1); }
  .hx-frame:hover img { transform: scale(1.04); }

  .hx-chip {
    position: absolute; z-index: 3; display: flex; align-items: center; gap: 0.5rem;
    font-size: 0.72rem; font-weight: 600; color: var(--p-text);
    background: var(--p-chip-bg); border: 1px solid var(--p-border);
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
    padding: 0.5rem 0.85rem; border-radius: 0.9rem; box-shadow: var(--p-shadow);
    animation: hxFloat 5s ease-in-out infinite;
  }
  .hx-chip-1 { bottom: -14px; left: -18px; animation-delay: -1s; }
  .hx-chip-2 { top: 16px; right: -22px; animation-delay: -3s; }
  .hx-chip-icon { font-size: 0.95rem; }

  @media (max-width: 480px) {
    .hx-chip-1 { left: -6px; }
    .hx-chip-2 { right: -6px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .hx-orb, .hx-frame, .hx-chip, .hx-text, .hx-image-col, .hx-role,
    .hx-avail-dot, .hx-caret { animation: none !important; }
  }
`;

export function HeroSectionSimple() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hx">
      <InlineStyles css={styles} />

      <div className="hx-grid" />
      <div className="hx-orb hx-orb-1" />
      <div className="hx-orb hx-orb-2" />
      <div className="hx-orb hx-orb-3" />

      <div className="hx-container">
        <div className="hx-inner">
          <div className="hx-text">
            <span className="hx-avail">
              <span className="hx-avail-dot" />
              Accepting 2 new client projects this month
            </span>

            <p className="hx-hello">Hi, I&apos;m</p>
            <h1 className="hx-name">
              Baliddawa <span className="hx-name-accent">Allan</span>
            </h1>

            <div className="hx-role-line" aria-live="polite">
              <span key={roleIndex} className="hx-role">
                {roles[roleIndex]}
              </span>
              <span className="hx-caret" aria-hidden="true" />
            </div>

            <p className="hx-sub">
              I help businesses launch websites and web systems that look sharp, load fast, and
              convert visitors into customers — with clear communication from kickoff to launch.
            </p>

            <div className="hx-loc">
              <MapPin size={14} /> Kampala, Uganda · Remote work worldwide
            </div>

            <div className="hx-cta">
              <a href="#contact" className="hx-btn hx-btn-primary">
                Start a Project <ArrowRight size={16} className="hx-arrow" />
              </a>
              <a href="#projects" className="hx-btn hx-btn-outline">
                See Live Work
              </a>
            </div>

            <div className="hx-foot">
              <div className="hx-stats">
                {stats.map((s) => (
                  <div key={s.label} className="hx-stat">
                    <div className="hx-stat-value">{s.value}</div>
                    <div className="hx-stat-label">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="hx-socials">
                {socials.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    className="hx-social"
                    aria-label={name}
                    title={name}
                    {...(href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="hx-image-col">
            <div className="hx-frame">
              <Image
                src="/images/allan.jpg"
                alt="Baliddawa Allan"
                fill
                priority
                quality={90}
                sizes="(max-width: 480px) 180px, (max-width: 1024px) 240px, 300px"
              />
              <div className="hx-chip hx-chip-1">
                <span className="hx-chip-icon">☕</span> Java · Spring Boot
              </div>
              <div className="hx-chip hx-chip-2">
                <span className="hx-chip-icon">⚛️</span> React · Next.js
              </div>
              <a href="#contact" className="hx-chat-badge" aria-label="Let's Chat">
                <svg className="hx-chat-ring" viewBox="0 0 100 100" aria-hidden="true">
                  <defs>
                    <path
                      id="hxChatCircle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text>
                    <textPath href="#hxChatCircle">
                      LET&apos;S CHAT • LET&apos;S CHAT • LET&apos;S CHAT •
                    </textPath>
                  </text>
                </svg>
                <span className="hx-chat-center">
                  <ArrowRight size={16} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
