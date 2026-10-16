import { profile } from '../data/portfolio';
import { emailHref, safeWebUrl } from '../lib/links';
import { Icon } from './Icon';

export function Contact() {
  const email = emailHref(profile.email);
  return (
    <section id="contact" className="contact-section container" aria-labelledby="contact-title">
      <div className="contact-topline">
        <p className="eyebrow">
          <span className="section-number">03</span> / WHAT’S NEXT?
        </p>
        <Icon name="asterisk" />
      </div>
      <h2 id="contact-title">
        Good things start
        <br />
        with a <span>conversation.</span>
      </h2>
      <div className="contact-bottom">
        <p>{profile.contact}</p>
        <div className="contact-details">
          {email ? (
            <a className="contact-email" href={email}>
              {profile.email}
              <Icon name="arrow-up-right" />
            </a>
          ) : (
            <p className="contact-email email-placeholder">
              [Your email address]<span className="detail-label">CONTACT DETAILS COMING SOON</span>
            </p>
          )}
          <div className="social-links">
            {profile.socialLinks.map((link) => {
              const href = safeWebUrl(link.url);
              return href ? (
                <a key={link.label} href={href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <Icon name="arrow-up-right" />
                </a>
              ) : null;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
