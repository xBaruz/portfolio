import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TARGETS = [
  { selector: 'header', variant: 'up' },
  { selector: '#hero-section .left-section > *', variant: 'up', stagger: 90 },
  { selector: '#hero-section .right-section .image', variant: 'fade' },
  { selector: '.education-card', variant: 'up', stagger: 110, cycle: 3 },
  { selector: '.skills-orbit-stage', variant: 'zoom' },
  { selector: '.project-card', variant: 'up', stagger: 110, cycle: 3 },
  { selector: '.projects-more-wrapper', variant: 'up' },
  { selector: '.all-projects-topbar', variant: 'up' },
  { selector: '.selected-project-info', variant: 'up' },
  { selector: '.selected-project-media', variant: 'zoom', stagger: 120 },
  { selector: '.contact-section .left', variant: 'left' },
  { selector: '.contact-section .right', variant: 'right' },
  { selector: '.footer-container', variant: 'up' },
];

const REVEAL_CLASSES = [
  'reveal',
  'reveal-up',
  'reveal-zoom',
  'reveal-fade',
  'reveal-left',
  'reveal-right',
  'is-visible',
];

const DURATION = 700;

export default function RevealOnScroll() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timers = [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          const delay = Number(el.dataset.revealDelay) || 0;

          observer.unobserve(el);
          el.classList.add('is-visible');

          timers.push(
            setTimeout(() => {
              el.classList.remove(...REVEAL_CLASSES);
            }, DURATION + delay + 150)
          );
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    TARGETS.forEach(({ selector, variant, stagger = 0, cycle = 0 }) => {
      document.querySelectorAll(selector).forEach((el, index) => {
        const step = cycle ? index % cycle : index;
        const delay = step * stagger;

        el.dataset.revealDelay = String(delay);
        el.style.setProperty('--reveal-delay', `${delay}ms`);
        el.classList.add('reveal', `reveal-${variant}`);
        observer.observe(el);
      });
    });

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [pathname]);

  return null;
}
