import { useRef, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function AnimatedCounter({
  value,
  suffix = "",
  duration = 1600,
  easing = 'easeOut',
  className = "",
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion) return;

    let observer;
    const started = { done: false };

    const markInView = () => {
      if (started.done) return;
      started.done = true;
      setInView(true);
      if (observer) observer.disconnect();
    };

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) markInView();
          });
        },
        { threshold: 0.1, rootMargin: "40px 0px 40px 0px" }
      );
      observer.observe(el);
    } else {
      markInView();
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!inView) return;

    const target = value;
    let rafId;
    let startTime = null;

    setDisplay(0);

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased =
        easing === 'easeOut'
          ? 1 - Math.pow(1 - progress, 3)
          : easing === 'linear'
          ? progress
          : 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(target * eased));
      if (progress < 1) rafId = requestAnimationFrame(step);
      else setDisplay(target);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      setDisplay(target);
    };
  }, [inView, value, duration, easing]);

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      {display.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}
