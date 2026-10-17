import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Icon } from './Icon';

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setIsVisible(scrollTop > 240);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
    if (window.location.hash !== '#home') {
      window.history.pushState(null, '', '#home');
    }
  };

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <motion.a
      href="#home"
      onClick={handleClick}
      className={`back-to-top-button ${isVisible ? 'is-visible' : ''}`}
      aria-label="Back to top"
      title="Back to top"
      whileHover={shouldReduceMotion ? undefined : { scale: 1.08, y: -2 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      <svg
        className="back-to-top-ring"
        width="44"
        height="44"
        viewBox="0 0 44 44"
        aria-hidden="true"
      >
        <circle className="ring-track" cx="22" cy="22" r={radius} strokeWidth="2.5" fill="none" />
        <circle
          className="ring-indicator"
          cx="22"
          cy="22"
          r={radius}
          strokeWidth="2.5"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <span className="back-to-top-icon" aria-hidden="true">
        <Icon name="arrow-up" size={16} />
      </span>
      <span className="sr-only">Back to top</span>
    </motion.a>
  );
}
