import { type ChangeEvent, type FormEvent, useRef, useState } from 'react';
import { profile } from '../data/portfolio';
import {
  type ContactFormErrors,
  type ContactFormInput,
  EMAIL_MAX_LENGTH,
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  SUBJECT_MAX_LENGTH,
  submitContactForm,
  validateContactForm,
} from '../lib/contact';
import { emailHref, safeWebUrl } from '../lib/links';
import { Icon } from './Icon';
import { ScrollReveal } from './Reveal';

const INITIAL_FORM: ContactFormInput = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const email = emailHref(profile.email);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitBanner, setSubmitBanner] = useState<{
    type: 'success' | 'error';
    message: string;
    mailtoUrl?: string;
  } | null>(null);
  const submittingRef = useRef(false);

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        success = true;
      }
    } catch {
      // Fallback to execCommand below
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = profile.email;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        // Fallback failed
      }
    }

    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleFieldChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const fieldName = name as keyof ContactFormInput;
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
    if (errors[fieldName]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[fieldName];
        return next;
      });
    }
    if (submitBanner?.type === 'error') {
      setSubmitBanner(null);
    }
  };

  const handleFieldBlur = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const fieldName = name as keyof ContactFormInput;
    if (!value.trim() && fieldName === 'subject') return;
    const validation = validateContactForm({ ...formData, [fieldName]: value });
    if (validation.errors[fieldName]) {
      setErrors((prev) => ({ ...prev, [fieldName]: validation.errors[fieldName] }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const validation = validateContactForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitBanner({
        type: 'error',
        message: 'Please correct the highlighted fields before sending.',
      });
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setErrors({});
    setSubmitBanner(null);

    try {
      const result = await submitContactForm(formData, {
        recipientEmail: profile.email,
      });

      if (!result.ok) {
        if (result.status === 'validation_error') {
          setErrors(result.errors);
        }
        setSubmitBanner({
          type: 'error',
          message: result.message,
        });
        return;
      }

      setFormData(INITIAL_FORM);
      setSubmitBanner({
        type: 'success',
        message: result.message,
        mailtoUrl: result.mode === 'mailto' ? result.mailtoUrl : undefined,
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacts" className="contact-section container" aria-labelledby="contact-title">
      <span id="contact" className="section-anchor" aria-hidden="true" />
      <div className="contact-grid">
        <div className="contact-lead">
          <p className="eyebrow">
            <span className="section-number">05</span> / CONTACTS &amp; DISPATCH
          </p>
          <h1 id="contact-title">
            Start a
            <br />
            <span>conversation.</span>
          </h1>
          <p className="contact-description">{profile.contact}</p>

          <dl className="contact-spec-list">
            <div className="contact-spec-row">
              <dt>AVAILABILITY</dt>
              <dd>
                <span className="status-dot" aria-hidden="true" /> Open to OJT / internships, junior
                roles &amp; collaborations
              </dd>
            </div>
            <div className="contact-spec-row">
              <dt>LOCATION</dt>
              <dd>Cebu, Philippines (UTC+8)</dd>
            </div>
            <div className="contact-spec-row">
              <dt>FOCUS</dt>
              <dd>Full-Stack Web, Edge AI &amp; Hardware-Integrated Systems</dd>
            </div>
          </dl>

          <div className="contact-channels-stack">
            {email && (
              <div className="contact-email-card">
                <span className="contact-card-label">DIRECT ELECTRONIC MAIL</span>
                <div className="contact-email-row">
                  <a className="contact-email" href={email}>
                    <span>{profile.email}</span>
                    <Icon name="arrow-up-right" size={18} />
                  </a>
                  <button
                    type="button"
                    className={`copy-email-btn ${copied ? 'is-copied' : ''}`}
                    onClick={handleCopyEmail}
                    aria-label={copied ? 'Email address copied to clipboard' : 'Copy email address'}
                    title={copied ? 'Copied to clipboard!' : 'Copy email address'}
                  >
                    <Icon name={copied ? 'check' : 'copy'} size={14} />
                    <span className="copy-btn-text">{copied ? 'Copied' : 'Copy email'}</span>
                  </button>
                </div>
              </div>
            )}

            <div className="contact-directory">
              <span className="contact-card-label">VERIFIED PROFILES &amp; REPOSITORIES</span>
              <div className="social-links">
                {profile.socialLinks.map((link) => {
                  const href = safeWebUrl(link.url);
                  const isGithubProfile = link.label.toLowerCase().includes('github');
                  return href ? (
                    <a key={link.label} href={href} target="_blank" rel="noopener noreferrer">
                      <span className="social-link-label">
                        <Icon name={isGithubProfile ? 'github' : 'git'} size={14} />
                        <span>{link.label}</span>
                      </span>
                      <Icon name="arrow-up-right" size={14} className="social-link-arrow" />
                    </a>
                  ) : null;
                })}
              </div>
            </div>
          </div>
        </div>

        <ScrollReveal delay={0.06} className="contact-details">
          <form
            className="contact-form-card"
            noValidate
            onSubmit={handleSubmit}
            aria-labelledby="contact-form-heading"
          >
            <div className="contact-form-header">
              <div>
                <span className="contact-card-label">DIRECT MESSAGE DISPATCH // CONTACT ME</span>
                <h2 id="contact-form-heading" className="contact-form-title">
                  Send a message
                </h2>
              </div>
              <Icon name="mail" size={18} className="contact-form-icon" />
            </div>

            <p className="contact-form-intro">
              Share internship / OJT details, entry-level role opportunities, or collaborative
              project inquiries below. Required fields are marked with an asterisk (*).
            </p>

            <div className="contact-form-fields">
              <div className="form-field-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    <span>Full Name</span>
                    <span className="required-mark" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={NAME_MAX_LENGTH}
                    value={formData.name}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    disabled={isSubmitting}
                    placeholder="Your name"
                    className={`form-input ${errors.name ? 'is-invalid' : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="field-error" role="alert">
                      <Icon name="alert-circle" size={13} />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    <span>Email Address</span>
                    <span className="required-mark" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={EMAIL_MAX_LENGTH}
                    value={formData.email}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    disabled={isSubmitting}
                    placeholder="you@example.com"
                    className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="field-error" role="alert">
                      <Icon name="alert-circle" size={13} />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="form-field">
                <div className="form-label-row">
                  <label htmlFor="contact-subject" className="form-label">
                    <span>Subject</span>
                  </label>
                  <span className="form-optional-tag">Optional</span>
                </div>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  autoComplete="off"
                  maxLength={SUBJECT_MAX_LENGTH}
                  value={formData.subject}
                  onChange={handleFieldChange}
                  onBlur={handleFieldBlur}
                  disabled={isSubmitting}
                  placeholder="Internship / OJT opportunity, junior developer role, or project collaboration"
                  className={`form-input ${errors.subject ? 'is-invalid' : ''}`}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="field-error" role="alert">
                    <Icon name="alert-circle" size={13} />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="form-field">
                <div className="form-label-row">
                  <label htmlFor="contact-message" className="form-label">
                    <span>Message</span>
                    <span className="required-mark" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <span id="contact-message-counter" className="form-char-counter">
                    {formData.message.length} / {MESSAGE_MAX_LENGTH}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={MESSAGE_MAX_LENGTH}
                  value={formData.message}
                  onChange={handleFieldChange}
                  onBlur={handleFieldBlur}
                  disabled={isSubmitting}
                  placeholder="Share role details, internship timeline, project goals, or technical questions..."
                  className={`form-textarea ${errors.message ? 'is-invalid' : ''}`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message
                      ? 'contact-message-error contact-message-counter'
                      : 'contact-message-counter'
                  }
                />
                {errors.message && (
                  <p id="contact-message-error" className="field-error" role="alert">
                    <Icon name="alert-circle" size={13} />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>
            </div>

            {submitBanner && (
              <div
                className={`contact-form-status ${
                  submitBanner.type === 'success' ? 'is-success' : 'is-error'
                }`}
                role={submitBanner.type === 'error' ? 'alert' : 'status'}
                aria-live="polite"
              >
                <Icon name={submitBanner.type === 'success' ? 'check' : 'alert-circle'} size={16} />
                <div className="contact-status-content">
                  <span>{submitBanner.message}</span>
                  {submitBanner.mailtoUrl && (
                    <a className="contact-status-mailto" href={submitBanner.mailtoUrl}>
                      <span>Open pre-filled email draft</span>
                      <Icon name="arrow-up-right" size={13} />
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="contact-form-actions">
              <button
                type="submit"
                className="button button-primary contact-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Icon name="loader" size={15} className="icon-spin" />
                    <span>Sending message...</span>
                  </>
                ) : (
                  <>
                    <span>Send message</span>
                    <Icon name="send" size={14} />
                  </>
                )}
              </button>
              <span className="contact-form-privacy">
                <Icon name="shield" size={13} />
                <span>Sanitized client &amp; transport validation</span>
              </span>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
