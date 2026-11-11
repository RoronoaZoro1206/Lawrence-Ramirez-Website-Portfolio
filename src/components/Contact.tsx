import { useState } from 'react';
import { profile } from '../data/portfolio';
import { emailHref, safeWebUrl } from '../lib/links';
import { Icon } from './Icon';

export function Contact() {
  const email = emailHref(profile.email);
  const [copied, setCopied] = useState(false);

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

  return (
    <section id="contact" className="contact-section container" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div className="contact-lead">
          <p className="eyebrow">
            <span className="section-number">03</span> / CONTACT &amp; DISPATCH
          </p>
          <h2 id="contact-title">
            Start a
            <br />
            <span>conversation.</span>
          </h2>
          <p className="contact-description">{profile.contact}</p>

          <dl className="contact-spec-list">
            <div className="contact-spec-row">
              <dt>AVAILABILITY</dt>
              <dd>
                <span className="status-dot" aria-hidden="true" /> Open to engineering roles &amp;
                consulting
              </dd>
            </div>
            <div className="contact-spec-row">
              <dt>LOCATION</dt>
              <dd>Cebu, Philippines (UTC+8)</dd>
            </div>
            <div className="contact-spec-row">
              <dt>FOCUS</dt>
              <dd>Full-Stack Web, Edge AI &amp; Distributed Backend</dd>
            </div>
          </dl>
        </div>

        <div className="contact-details">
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
    </section>
  );
}
