import type { Variants } from 'motion/react';
import { motion, useReducedMotion } from 'motion/react';
import { profile } from '../data/portfolio';
import { safeWebUrl } from '../lib/links';
import { Icon } from './Icon';

function HeroArtwork() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="hero-portrait-stage"
      aria-label="Portrait and engineering profile of Lawrence Ramirez"
      initial={{ opacity: shouldReduceMotion ? 1 : 0, scale: shouldReduceMotion ? 1 : 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: shouldReduceMotion ? 0 : 0.15 }}
    >
      <div className="portrait-glow-halo" aria-hidden="true" />

      {/* Decorative Blueprint Corner Crosshairs */}
      <span className="stage-crosshair crosshair-tl" aria-hidden="true">
        +
      </span>
      <span className="stage-crosshair crosshair-tr" aria-hidden="true">
        +
      </span>
      <span className="stage-crosshair crosshair-bl" aria-hidden="true">
        +
      </span>
      <span className="stage-crosshair crosshair-br" aria-hidden="true">
        +
      </span>

      <motion.div
        className="hero-portrait-card"
        whileHover={shouldReduceMotion ? undefined : { y: -6, transition: { duration: 0.25 } }}
      >
        {/* Sleek Developer Window Header */}
        <div className="stage-window-bar" aria-hidden="true">
          <div className="window-dots">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <div className="window-title">
            <Icon name="terminal" size={11} />
            <span>lawrence.dev // full-stack & edge-ai</span>
            <span className="terminal-cursor" aria-hidden="true" />
          </div>
          <div className="window-live-pill">
            <span className="status-pulse" />
            <span>ONLINE</span>
          </div>
        </div>

        {/* Central Portrait Canvas with Soft Ambient Lighting & Subtle Fade */}
        <div className="portrait-image-wrapper">
          <div className="portrait-backdrop-mesh" aria-hidden="true" />
          <img
            src="/lawrence-profile.png"
            alt="Lawrence Ramirez — Full-Stack & AI Systems Software Engineer"
            className="portrait-image"
            width="460"
            height="460"
            loading="eager"
          />
          <div className="portrait-fade-overlay" aria-hidden="true" />
        </div>

        {/* Top Floating Badges */}
        <motion.div
          className="portrait-badge badge-status"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
          transition={{ duration: 0.18 }}
        >
          <span className="status-pulse" aria-hidden="true" />
          <span>Available for opportunities</span>
        </motion.div>

        <motion.div
          className="portrait-badge badge-tech"
          aria-hidden="true"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
          transition={{ duration: 0.18 }}
        >
          <Icon name="sparkles" size={13} />
          <span>Full-Stack & Edge AI</span>
        </motion.div>

        {/* Floating Mini Code Pill */}
        <motion.div
          className="portrait-floating-code"
          aria-hidden="true"
          initial={shouldReduceMotion ? undefined : { opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.25 }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.03, x: 2 }}
        >
          <span className="code-lang">TS</span>
          <code>
            <span className="code-kw">const</span> <span className="code-var">spec</span> = &#123;{' '}
            <span className="code-prop">vision</span>: <span className="code-val">'YOLO26'</span>,{' '}
            <span className="code-prop">web</span>: <span className="code-val">'React 19'</span>{' '}
            &#125;
          </code>
        </motion.div>

        {/* Bottom Metric Pedestal */}
        <div className="portrait-stat-card" aria-hidden="true">
          <div className="stat-main">
            <span className="stat-number">6+</span>
            <div className="stat-text">
              <strong>Engineered Systems</strong>
              <span>Production & Research</span>
            </div>
          </div>
          <div className="stat-divider" />
          <div className="stat-badge-sub">
            <Icon name="check" size={13} />
            <span>WCAG 2.1 AA</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const githubUrl = safeWebUrl(profile.socialLinks[0]?.url);
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.09,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section className="hero container" aria-labelledby="hero-heading">
      <motion.div
        className="hero-copy"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
      >
        <motion.p className="eyebrow" variants={itemVariants}>
          <span className="tiny-square" /> A PERSONAL PROGRAMMING PORTFOLIO
        </motion.p>
        <motion.h1 id="hero-heading" variants={itemVariants}>
          Code.
          <br />
          Craft.
          <br />
          <span className="accent-word">
            Curiosity
            <Icon name="asterisk" />.
          </span>
        </motion.h1>
        <motion.p className="hero-focus" variants={itemVariants}>
          {profile.focus}
        </motion.p>
        <motion.p className="hero-description" variants={itemVariants}>
          {profile.introduction}
        </motion.p>
        <motion.div className="hero-actions" variants={itemVariants}>
          <motion.a
            className="button button-primary"
            href="#work"
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          >
            Explore my work <Icon name="arrow-down" />
          </motion.a>
          <motion.a
            className="text-link"
            href="#about"
            whileHover={shouldReduceMotion ? undefined : { x: 2 }}
          >
            A little about me <Icon name="arrow-up-right" />
          </motion.a>
          {githubUrl && (
            <motion.a
              className="text-link hero-github-link"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lawrence Ramirez on GitHub"
              whileHover={shouldReduceMotion ? undefined : { x: 2 }}
            >
              <Icon name="github" />
              <span>GitHub</span>
            </motion.a>
          )}
        </motion.div>
      </motion.div>
      <HeroArtwork />
      <motion.div
        className="hero-bottom"
        initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.2 }}
      >
        <span>THOUGHTFUL ARCHITECTURE • INTENTIONAL EXECUTION • 6 REPOSITORIES</span>
        <a href="#work">
          SEE ALL WORK <Icon name="arrow-down" />
        </a>
      </motion.div>
    </section>
  );
}
