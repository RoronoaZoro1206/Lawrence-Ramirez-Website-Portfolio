import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Icon } from './Icon';

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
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

  return (
    <a
      href="#home"
      onClick={handleClick}
      className={`back-to-top-button ${isVisible ? 'is-visible' : ''}`}
      aria-label="Back to top"
      title="Back to top"
    >
      <span className="back-to-top-icon" aria-hidden="true">
        <Icon name="arrow-up" size={16} />
      </span>
      <span className="sr-only">Back to top</span>
    </a>
  );
}
