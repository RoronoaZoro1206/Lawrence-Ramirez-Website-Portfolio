import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { profile } from '../data/portfolio';
import { emailHref, safeWebUrl } from '../lib/links';
import { Icon, type IconName } from './Icon';
import { Magnetic } from './Magnetic';

function getLinkIcon(label: string): IconName {
  const lower = label.toLowerCase();
  if (lower.includes('github')) return 'github';
  if (lower.includes('banana')) return 'eye';
  if (lower.includes('cebu')) return 'landmark';
  if (lower.includes('fingerprint')) return 'fingerprint';
  if (lower.includes('ssg') || lower.includes('equipment')) return 'briefcase';
  if (lower.includes('ncip')) return 'database';
  return 'arrow-up-right';
}

export function Contact() {
  const email = emailHref(profile.email);
  const shouldReduceMotion = useReducedMotion();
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
      <motion.div
        className="contact-topline"
        initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.45 }}
      >
        <p className="eyebrow">
          <span className="section-number">03</span> / WHAT’S NEXT?
        </p>
        <Icon name="asterisk" size={28} />
      </motion.div>
      <motion.h2
        id="contact-title"
        initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.06 }}
      >
        Good things start
        <br />
        with a <span>conversation.</span>
      </motion.h2>
      <motion.div
        className="contact-bottom"
        initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.12 }}
      >
        <p>{profile.contact}</p>
        <div className="contact-details">
          {email && (
            <div className="contact-email-row">
              <motion.a
                className="contact-email"
                href={email}
                whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                transition={{ duration: 0.18 }}
              >
                {profile.email}
                <Icon name="arrow-up-right" size={20} />
              </motion.a>
              <Magnetic strength={0.25}>
                <motion.button
                  type="button"
                  className={`copy-email-btn ${copied ? 'is-copied' : ''}`}
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email address copied to clipboard' : 'Copy email address'}
                  title={copied ? 'Copied to clipboard!' : 'Copy email address'}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                >
                  <Icon name={copied ? 'check' : 'copy'} size={14} />
                  <span className="copy-btn-text">{copied ? 'Copied!' : 'Copy'}</span>
                </motion.button>
              </Magnetic>
            </div>
          )}

          <div className="contact-availability-card">
            <div className="availability-status">
              <span className="status-pulse" aria-hidden="true" />
              <span>Available for engineering engagements</span>
            </div>
            <p className="availability-desc">
              Open to full-stack engineering, edge AI computer vision, and distributed backend
              architecture. Direct inquiry response within 24 hours.
            </p>
          </div>

          <div className="social-links">
            {profile.socialLinks.map((link) => {
              const href = safeWebUrl(link.url);
              const linkIcon = getLinkIcon(link.label);
              return href ? (
                <motion.a
                  key={link.label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={shouldReduceMotion ? undefined : { x: 3, y: -1 }}
                  transition={{ duration: 0.15 }}
                >
                  <Icon name={linkIcon} size={15} />
                  <span>{link.label}</span>
                  <Icon name="arrow-up-right" size={13} />
                </motion.a>
              ) : null;
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
