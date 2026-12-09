'use client';

import { FormEvent, useState } from 'react';
import { Mail, MessageCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { CONTACT_INFO, PROJECT_TYPES } from '@/lib/constants';
import { validateEmail, validateMinLength, validateRequired } from '@/utils/validation';
import { InlineStyles } from '@/components/inline-styles';

type FormState = {
  name: string;
  email: string;
  projectType: string;
  details: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  name: '',
  email: '',
  projectType: '',
  details: '',
};

function buildMessage(data: FormState) {
  const typeLabel =
    PROJECT_TYPES.find((t) => t.value === data.projectType)?.label || data.projectType || 'Not specified';

  return [
    `New project inquiry from ${data.name}`,
    ``,
    `Email: ${data.email}`,
    `Project type: ${typeLabel}`,
    ``,
    `Details:`,
    data.details.trim(),
  ].join('\n');
}

function validate(data: FormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!validateRequired(data.name)) errors.name = 'Please enter your name';
  if (!validateRequired(data.email)) errors.email = 'Please enter your email';
  else if (!validateEmail(data.email)) errors.email = 'Enter a valid email address';
  if (!validateRequired(data.projectType)) errors.projectType = 'Select a project type';
  if (!validateRequired(data.details)) errors.details = 'Tell me a bit about the project';
  else if (!validateMinLength(data.details, 20))
    errors.details = 'Add a bit more detail (at least 20 characters)';

  return errors;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [channel, setChannel] = useState<'email' | 'whatsapp' | null>(null);

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status === 'sent') setStatus('idle');
  };

  const send = (method: 'email' | 'whatsapp') => {
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('sending');
    setChannel(method);

    const message = buildMessage(form);
    const subject = `Project inquiry from ${form.name}`;

    window.setTimeout(() => {
      if (method === 'email') {
        const mailto = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
        window.location.href = mailto;
      } else {
        const whatsapp = `https://wa.me/${CONTACT_INFO.phoneE164}?text=${encodeURIComponent(message)}`;
        window.open(whatsapp, '_blank', 'noopener,noreferrer');
      }
      setStatus('sent');
    }, 350);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send('email');
  };

  return (
    <form className="ps-card ps-fade-up contact-form" noValidate onSubmit={onSubmit}>
      <InlineStyles css={`
        .contact-form .cf-error {
          font-size: 0.75rem;
          color: #ef4444;
          margin-top: 0.2rem;
        }
        .contact-form .ps-input.is-invalid,
        .contact-form .ps-select.is-invalid,
        .contact-form .ps-textarea.is-invalid {
          border-color: color-mix(in srgb, #ef4444 55%, transparent);
          box-shadow: 0 0 0 3px color-mix(in srgb, #ef4444 12%, transparent);
        }
        .cf-actions {
          display: grid;
          gap: 0.75rem;
          margin-top: 0.75rem;
        }
        @media (min-width: 520px) {
          .cf-actions { grid-template-columns: 1fr 1fr; }
        }
        .cf-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          padding: 0.8rem 1.2rem;
          border-radius: var(--p-pill);
          font-family: var(--font-body);
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          border: 1px solid transparent;
          transition: transform var(--p-ease), box-shadow var(--p-ease), background var(--p-ease), border-color var(--p-ease);
        }
        .cf-btn:disabled { opacity: 0.7; cursor: wait; }
        .cf-btn:active:not(:disabled) { transform: scale(0.98); }
        .cf-btn-email {
          background: var(--p-accent);
          color: var(--p-accent-ink);
          border-radius: var(--p-cta-radius);
        }
        .cf-btn-email:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px color-mix(in srgb, var(--p-accent) 40%, transparent);
        }
        .cf-btn-wa {
          background: color-mix(in srgb, #22c55e 12%, transparent);
          color: var(--p-green);
          border-color: color-mix(in srgb, #22c55e 30%, transparent);
        }
        .cf-btn-wa:hover:not(:disabled) {
          transform: translateY(-2px);
          background: color-mix(in srgb, #22c55e 18%, transparent);
          box-shadow: 0 10px 24px color-mix(in srgb, #22c55e 18%, transparent);
        }
        .cf-success {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          margin-top: 1rem;
          padding: 0.85rem 1rem;
          border-radius: 0.9rem;
          background: color-mix(in srgb, var(--p-green) 10%, transparent);
          border: 1px solid color-mix(in srgb, var(--p-green) 24%, transparent);
          color: var(--p-green);
          font-size: 0.85rem;
          line-height: 1.55;
        }
        .cf-hint {
          margin-top: 0.85rem;
          font-size: 0.78rem;
          color: var(--p-dim);
          line-height: 1.5;
        }
      `} />

      <p className="ps-card-heading">Send a Message</p>

      <div className="ps-form-group">
        <label className="ps-label" htmlFor="contact-name">
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          className={`ps-input${errors.name ? ' is-invalid' : ''}`}
          placeholder="Jane Nakato"
          value={form.name}
          onChange={(e) => update('name', e.target.value)}
          autoComplete="name"
        />
        {errors.name && <p className="cf-error">{errors.name}</p>}
      </div>

      <div className="ps-form-group">
        <label className="ps-label" htmlFor="contact-email">
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          className={`ps-input${errors.email ? ' is-invalid' : ''}`}
          placeholder="jane@company.com"
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          autoComplete="email"
        />
        {errors.email && <p className="cf-error">{errors.email}</p>}
      </div>

      <div className="ps-form-group">
        <label className="ps-label" htmlFor="contact-type">
          Project Type
        </label>
        <select
          id="contact-type"
          className={`ps-select${errors.projectType ? ' is-invalid' : ''}`}
          value={form.projectType}
          onChange={(e) => update('projectType', e.target.value)}
        >
          <option value="" disabled>
            What do you need help with?
          </option>
          {PROJECT_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
        {errors.projectType && <p className="cf-error">{errors.projectType}</p>}
      </div>

      <div className="ps-form-group">
        <label className="ps-label" htmlFor="contact-details">
          Project Details
        </label>
        <textarea
          id="contact-details"
          rows={4}
          className={`ps-textarea${errors.details ? ' is-invalid' : ''}`}
          placeholder="Goals, timeline, budget range, and anything else I should know…"
          value={form.details}
          onChange={(e) => update('details', e.target.value)}
        />
        {errors.details && <p className="cf-error">{errors.details}</p>}
      </div>

      <div className="cf-actions">
        <button type="submit" className="cf-btn cf-btn-email" disabled={status === 'sending'}>
          {status === 'sending' && channel === 'email' ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Opening email…
            </>
          ) : (
            <>
              <Mail size={16} /> Send via Email
            </>
          )}
        </button>

        <button
          type="button"
          className="cf-btn cf-btn-wa"
          disabled={status === 'sending'}
          onClick={() => send('whatsapp')}
        >
          {status === 'sending' && channel === 'whatsapp' ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Opening WhatsApp…
            </>
          ) : (
            <>
              <MessageCircle size={16} /> Chat on WhatsApp
            </>
          )}
        </button>
      </div>

      {status === 'sent' && (
        <div className="cf-success" role="status">
          <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            Your inquiry is ready
            {channel === 'whatsapp' ? ' in WhatsApp' : ' in your email app'}. Send it and
            I&apos;ll get back within 24 hours.
          </span>
        </div>
      )}

      <p className="cf-hint">
        Prefer a quick call? Email{' '}
        <a href={`mailto:${CONTACT_INFO.email}`} style={{ color: 'var(--p-accent)' }}>
          {CONTACT_INFO.email}
        </a>{' '}
        or message {CONTACT_INFO.phone} / {CONTACT_INFO.phoneSecondaryLocal}.
      </p>
    </form>
  );
}
