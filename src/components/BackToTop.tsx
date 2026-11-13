import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../lib/motion';
import { getTabHref, type TabId } from '../lib/router';
import { Icon } from './Icon';

export function BackToTop({ activeTab = 'home' }: { activeTab?: TabId }) {
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = usePrefersReducedMotion();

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
  };

  return (
    <a
      href={getTabHref(activeTab)}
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
