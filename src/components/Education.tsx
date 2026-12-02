import { useEffect, useRef, useState } from 'react';
import {
  certifications,
  type CertificationItem,
  education,
  type EducationItem,
} from '../data/portfolio';
import { safeWebUrl } from '../lib/links';
import { Icon } from './Icon';
import { ScrollReveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type EducationProps = {
  items?: EducationItem[];
  certs?: CertificationItem[];
};

export function Education({ items = education, certs = certifications }: EducationProps) {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [copiedCertId, setCopiedCertId] = useState<string | null>(null);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // While the certificate modal is open: move focus in, keep Tab inside, restore focus on close.
  useEffect(() => {
    if (!activeCert) return;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCert(null);
        return;
      }
      if (e.key !== 'Tab' || !modalRef.current) return;
      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !modalRef.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !modalRef.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [activeCert]);

  const handleCopyCertId = async (credentialId: string) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(credentialId);
        setCopiedCertId(credentialId);
        setTimeout(() => setCopiedCertId(null), 2000);
      }
    } catch {
      // clipboard fallback ignored
    }
  };

  return (
    <section
      id="education"
      className="education-section section container"
      aria-labelledby="education-heading"
    >
      <SectionHeading
        id="education-heading"
        number="04"
        label="EDUCATION & CERTIFICATIONS"
        title="Academic foundation & credentials."
        description="Undergraduate Information Technology engineering, scholarship distinction, secondary STEM & foreign language honors, and verified technical certifications."
      />

      <div className="education-grid">
        {items.map((item, index) => {
          const logoSrc = item.logo?.trim();
          const logoWebp = item.logoWebp?.trim();
          const logoAlt = item.logoAlt?.trim() || `${item.institution} Official Seal`;
          const mapHref = safeWebUrl(item.mapUrl);

          return (
            <ScrollReveal key={item.id} delay={index * 0.05}>
              <article className="education-card">
                <div className="education-card-top">
                  <div className="education-meta-bar">
                    <span className="education-index-code">EDU-0{index + 1}</span>
                    <span className="project-meta-sep" aria-hidden="true">
                      /
                    </span>
                    <span className="education-period">{item.period}</span>
                  </div>

                  <div className="education-badges">
                    {item.honors && (
                      <span className="education-badge education-badge--honors">{item.honors}</span>
                    )}
                    {item.gpa && (
                      <span className="education-badge education-badge--gpa">
                        {item.jhsGpa ? `SHS: ${item.gpa}` : item.gpa}
                      </span>
                    )}
                    {item.jhsGpa && (
                      <span className="education-badge education-badge--gpa">
                        JHS: {item.jhsGpa.replace(/\s*\(JHS\)$/i, '')}
                      </span>
                    )}
                    {item.placeholder && (
                      <span
                        className="placeholder-badge"
                        title="Structured placeholder entry — exact institution and degree details will be updated"
                      >
                        Details coming soon
                      </span>
                    )}
                  </div>
                </div>

                <div className="education-identity">
                  {logoSrc && (
                    <div className="education-logo-frame">
                      <picture>
                        {logoWebp && <source srcSet={logoWebp} type="image/webp" />}
                        <img
                          src={logoSrc}
                          alt={logoAlt}
                          width={72}
                          height={72}
                          loading="lazy"
                          decoding="async"
                          className="education-logo-img"
                        />
                      </picture>
                    </div>
                  )}

                  <div className="education-title-group">
                    <h2 className="education-degree">
                      {mapHref ? (
                        <a
                          className="education-map-link"
                          href={mapHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${item.institution} on Google Maps`}
                        >
                          <span>{item.institution}</span>
                          <Icon name="arrow-up-right" size={16} className="education-map-arrow" />
                        </a>
                      ) : (
                        item.institution
                      )}
                    </h2>
                    <p className="education-institution">
                      <Icon name="graduation-cap" size={15} />
                      <span>{item.degree}</span>
                      <span className="project-meta-sep" aria-hidden="true">
                        ·
                      </span>
                      {mapHref ? (
                        <a
                          className="education-location-link"
                          href={mapHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${item.institution} (${item.location}) on Google Maps`}
                        >
                          <Icon name="location" size={13} />
                          <span>{item.location}</span>
                        </a>
                      ) : (
                        <span>{item.location}</span>
                      )}
                    </p>
                  </div>
                </div>

                {(item.track ||
                  item.scholarship ||
                  item.specialProgram ||
                  item.honors ||
                  item.gpa ||
                  item.jhsGpa) && (
                  <dl className="education-specs">
                    {item.track && (
                      <div className="education-spec-cell">
                        <dt>
                          {item.specialProgram ? 'TRACK / STRAND (SHS)' : 'PROGRAM & COLLEGE'}
                        </dt>
                        <dd>{item.track}</dd>
                      </div>
                    )}
                    {item.scholarship && (
                      <div className="education-spec-cell">
                        <dt>SCHOLARSHIP DISTINCTION</dt>
                        <dd>{item.scholarship}</dd>
                      </div>
                    )}
                    {item.specialProgram && (
                      <div className="education-spec-cell">
                        <dt>SPECIAL PROGRAM (JHS · 2017 – 2020)</dt>
                        <dd>{item.specialProgram}</dd>
                      </div>
                    )}
                    {(item.honors || item.gpa || item.jhsGpa) && (
                      <div className="education-spec-cell">
                        <dt>
                          {item.scholarship ? 'ACADEMIC STANDING & GWA' : 'DISTINCTION & AVERAGE'}
                        </dt>
                        <dd>
                          {item.scholarship
                            ? [
                                item.gpa ? `${item.gpa} (General Weighted Average)` : null,
                                item.honors ? `${item.honors} (${item.period})` : null,
                              ]
                                .filter(Boolean)
                                .join(' · ')
                            : [
                                item.honors ? `Graduated ${item.honors}` : null,
                                item.gpa ? (item.jhsGpa ? `${item.gpa} (SHS)` : item.gpa) : null,
                                item.jhsGpa ?? null,
                              ]
                                .filter(Boolean)
                                .join(' · ')}
                        </dd>
                      </div>
                    )}
                  </dl>
                )}

                <p className="education-summary">{item.summary}</p>

                <div className="education-highlights">
                  <span className="highlights-label">KEY ACHIEVEMENTS &amp; HIGHLIGHTS</span>
                  <ul className="highlights-list">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx}>
                        <span className="highlight-marker" aria-hidden="true">
                          —
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>

      {certs.length > 0 && (
        <div className="certifications-subsection" aria-labelledby="certifications-subheading">
          <div className="certifications-subheader">
            <span className="eyebrow">
              <span>04.1</span>
              <span className="eyebrow-sep" aria-hidden="true">
                /
              </span>
              <span>VERIFIED TECHNICAL CERTIFICATIONS</span>
            </span>
            <h2 id="certifications-subheading" className="certifications-subtitle">
              Certifications &amp; Professional Credentials
            </h2>
          </div>

          <div className="certifications-grid">
            {certs.map((cert, index) => {
              const isCopied = copiedCertId === cert.credentialId;
              return (
                <ScrollReveal key={cert.id} delay={index * 0.05}>
                  <article className="certification-card">
                    <div className="certification-preview-col">
                      <figure className="certification-figure">
                        <button
                          type="button"
                          className="certification-preview-btn"
                          onClick={() => setActiveCert(cert)}
                          aria-label={`Inspect full certificate for ${cert.title} (${cert.issuer})`}
                        >
                          <picture>
                            {cert.imageWebp && <source srcSet={cert.imageWebp} type="image/webp" />}
                            <img
                              src={cert.image}
                              alt={cert.imageAlt}
                              width={1000}
                              height={678}
                              loading="eager"
                              className="certification-img"
                            />
                          </picture>
                          <span className="certification-zoom-pill">
                            <Icon name="eye" size={14} />
                            <span>Inspect Certificate</span>
                          </span>
                        </button>
                        <figcaption className="certification-caption">
                          <span className="certification-caption-id">
                            CERT ID // {cert.credentialId}
                          </span>
                          <button
                            type="button"
                            className="certification-copy-btn"
                            onClick={() => handleCopyCertId(cert.credentialId)}
                            aria-label={`Copy credential ID ${cert.credentialId}`}
                          >
                            <Icon name={isCopied ? 'check' : 'copy'} size={13} />
                            <span>{isCopied ? 'Copied' : 'Copy ID'}</span>
                          </button>
                        </figcaption>
                      </figure>
                    </div>

                    <div className="certification-content-col">
                      <div className="education-card-top">
                        <div className="education-meta-bar">
                          <span className="education-index-code">CERT-0{index + 1}</span>
                          <span className="project-meta-sep" aria-hidden="true">
                            /
                          </span>
                          <span className="education-period">{cert.issuedDate}</span>
                        </div>

                        <div className="education-badges">
                          <span className="education-badge education-badge--honors">
                            {cert.issuer}
                          </span>
                          <span className="education-badge education-badge--gpa">
                            Verified Credential
                          </span>
                        </div>
                      </div>

                      <h3 className="education-degree">{cert.title}</h3>
                      <p className="education-institution">
                        <Icon name="shield" size={15} />
                        <span>{cert.issuer}</span>
                        <span className="project-meta-sep" aria-hidden="true">
                          ·
                        </span>
                        <span>Awarded to {cert.recipient}</span>
                        {cert.signatory && (
                          <>
                            <span className="project-meta-sep" aria-hidden="true">
                              ·
                            </span>
                            <span>{cert.signatory}</span>
                          </>
                        )}
                      </p>

                      <dl className="education-specs">
                        <div className="education-spec-cell">
                          <dt>ISSUING ORGANIZATION</dt>
                          <dd>{cert.program ? `${cert.issuer} · ${cert.program}` : cert.issuer}</dd>
                        </div>
                        <div className="education-spec-cell">
                          <dt>COMPLETION DATE</dt>
                          <dd>{cert.issuedDate}</dd>
                        </div>
                        <div className="education-spec-cell">
                          <dt>CREDENTIAL ID</dt>
                          <dd className="certification-id-dd">{cert.credentialId}</dd>
                        </div>
                      </dl>

                      <p className="education-summary">{cert.summary}</p>

                      <div className="education-highlights">
                        <span className="highlights-label">KEY COMPETENCIES &amp; HIGHLIGHTS</span>
                        <ul className="highlights-list">
                          {cert.highlights.map((highlight, idx) => (
                            <li key={idx}>
                              <span className="highlight-marker" aria-hidden="true">
                                —
                              </span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      )}

      {activeCert && (
        <div
          className="certificate-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          onClick={() => setActiveCert(null)}
        >
          <div
            ref={modalRef}
            className="certificate-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="certificate-modal-header">
              <div className="certificate-modal-meta">
                <span className="education-index-code">{activeCert.issuer}</span>
                <h2 id="certificate-modal-title" className="certificate-modal-title">
                  {activeCert.title} — {activeCert.recipient} ({activeCert.issuedDate})
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="certificate-modal-close"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
              >
                <Icon name="x" size={18} />
                <span>Close</span>
              </button>
            </div>
            <div
              className="certificate-modal-body"
              tabIndex={0}
              role="region"
              aria-label="Certificate image (scrollable)"
            >
              <picture>
                {activeCert.imageWebp && <source srcSet={activeCert.imageWebp} type="image/webp" />}
                <img
                  src={activeCert.image}
                  alt={activeCert.imageAlt}
                  width={2000}
                  height={1355}
                  className="certificate-modal-img"
                />
              </picture>
            </div>
            <div className="certificate-modal-footer">
              <span>Cert ID: {activeCert.credentialId}</span>
              <span>Completion Date: {activeCert.issuedDate}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
