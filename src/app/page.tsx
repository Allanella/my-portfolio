import { HeroSectionSimple } from '@/components/hero-section-simple';
import { NavigationSimple } from '@/components/navigation-simple';
import { StatsSectionSimple } from '@/components/stats-section-simple';
import { ProjectsSectionSimple } from '@/components/projects-section-simple';
import { ServicesSectionSimple } from '@/components/services-section-simple';
import { ProcessSection } from '@/components/process-section';
import { EducationSectionSimple } from '@/components/education-section-simple';
import { TestimonialsSectionSimple } from '@/components/testimonials-section-simple';
import { FooterSimple } from '@/components/footer-simple';
import { ContactForm } from '@/components/contact-form';
import { CONTACT_INFO } from '@/lib/constants';
import { Mail, Phone, MapPin } from 'lucide-react';

const skills = [
  {
    label: 'Frontend',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'Angular', 'HTML5', 'CSS3'],
  },
  {
    label: 'Backend',
    tags: [
      'Java',
      'Spring Boot',
      'Node.js',
      'Express',
      'MongoDB',
      'MySQL',
      'PostgreSQL',
      'REST APIs',
    ],
  },
  {
    label: 'Tools & Cloud',
    tags: ['Git', 'Docker', 'AWS', 'Vercel', 'Postman', 'CI/CD', 'Agile', 'VS Code'],
  },
];

const contactInfo = [
  {
    icon: <Mail size={16} />,
    label: 'Email',
    value: CONTACT_INFO.email,
    note: CONTACT_INFO.responseNote,
    href: `mailto:${CONTACT_INFO.email}`,
  },
  {
    icon: <Phone size={16} />,
    label: 'Phone / WhatsApp',
    value: CONTACT_INFO.phone,
    note: 'Available 9 AM – 6 PM EAT',
    href: `https://wa.me/${CONTACT_INFO.phoneE164}`,
  },
  {
    icon: <Phone size={16} />,
    label: 'Second Line',
    value: `${CONTACT_INFO.phoneSecondaryLocal} · ${CONTACT_INFO.phoneSecondary}`,
    note: 'Calls & WhatsApp',
    href: `https://wa.me/${CONTACT_INFO.phoneSecondaryE164}`,
  },
  {
    icon: <MapPin size={16} />,
    label: 'Location',
    value: CONTACT_INFO.location,
    note: 'Remote-friendly worldwide',
    href: undefined,
  },
];

const reasons = [
  'Clear scope, timelines, and pricing before we start',
  'Live demos and weekly progress you can review',
  'Production-ready code with handover docs',
  'Support after launch — not just delivery day',
];

export default function Home() {
  return (
    <div className="portfolio-shell">
      <NavigationSimple />

      <section id="about">
        <HeroSectionSimple />
      </section>

      <StatsSectionSimple />

      <section id="skills" className="ps-section">
        <div className="ps-grid-bg" />
        <div
          className="ps-orb"
          style={{
            width: 380,
            height: 380,
            background: 'radial-gradient(circle, var(--p-orb-1) 0%, transparent 70%)',
            top: '-10%',
            right: '-5%',
          }}
        />

        <div className="ps-container">
          <div className="ps-header ps-fade-up">
            <span className="ps-eyebrow">Stack</span>
            <h2 className="ps-heading">Built With Tools That Scale</h2>
            <p className="ps-subheading">
              A practical stack for fast launches, clean maintenance, and long-term growth
            </p>
          </div>

          <div className="ps-skills-grid">
            {skills.map((s, i) => (
              <div
                key={s.label}
                className="ps-card ps-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <p className="ps-card-heading">{s.label}</p>
                <div className="ps-skill-tags">
                  {s.tags.map((t) => (
                    <span key={t} className="ps-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesSectionSimple />
      <ProcessSection />
      <ProjectsSectionSimple />
      <EducationSectionSimple />
      <TestimonialsSectionSimple />

      <section id="contact" className="ps-section">
        <div className="ps-grid-bg" />
        <div
          className="ps-orb"
          style={{
            width: 420,
            height: 420,
            background: 'radial-gradient(circle, var(--p-orb-1) 0%, transparent 70%)',
            bottom: '-15%',
            left: '-8%',
          }}
        />
        <div
          className="ps-orb"
          style={{
            width: 300,
            height: 300,
            background: 'radial-gradient(circle, var(--p-orb-2) 0%, transparent 70%)',
            top: '10%',
            right: '-5%',
          }}
        />

        <div className="ps-container">
          <div className="ps-header ps-fade-up">
            <span className="ps-eyebrow">Contact</span>
            <h2 className="ps-heading">Let&apos;s Build Your Next Win</h2>
            <p className="ps-subheading">
              Share your idea in under 2 minutes — get a clear reply with next steps within 24
              hours.
            </p>
          </div>

          <div className="ps-contact-grid">
            <ContactForm />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="ps-card ps-fade-up" style={{ animationDelay: '0.1s' }}>
                <p className="ps-card-heading">Reach Me Directly</p>
                <div>
                  {contactInfo.map((c) => (
                    <div key={c.label} className="ps-info-item">
                      <div className="ps-info-icon">{c.icon}</div>
                      <div>
                        <p className="ps-info-label">{c.label}</p>
                        {c.href ? (
                          <a
                            href={c.href}
                            className="ps-info-value"
                            style={{
                              color: 'inherit',
                              textDecoration: 'none',
                              display: 'inline-block',
                            }}
                            {...(c.href.startsWith('http')
                              ? { target: '_blank', rel: 'noopener noreferrer' }
                              : {})}
                          >
                            {c.value}
                          </a>
                        ) : (
                          <p className="ps-info-value">{c.value}</p>
                        )}
                        <p className="ps-info-note">{c.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ps-card ps-fade-up" style={{ animationDelay: '0.2s' }}>
                <p className="ps-card-heading">What You Get</p>
                <div className="ps-why-list">
                  {reasons.map((r) => (
                    <div key={r} className="ps-why-item">
                      <span className="ps-why-dot" />
                      {r}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterSimple />
    </div>
  );
}
