'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AavasMark } from '@/components/icons/AavasMark';
import styles from './Footer.module.css';

gsap.registerPlugin(ScrollTrigger);

const footerLinks = {
  Explore: [
    { label: 'Homes', href: '/properties' },
    { label: 'Living', href: '/about' },
    { label: 'Story', href: '/about' },
    { label: 'Advisory', href: '/become-a-broker' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/about' },
    { label: 'Press', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  Connect: [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/getaavas?igsh=MXY5dmdraDJiaHIzMQ==',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/getaavas',
    },
    
    {
      label: 'Email',
      href: 'mailto:getaavas@gmail.com',
    },
  ],
};

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const footer = footerRef.current!;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: footer,
        start: 'top 70%',
        once: true,
      },
      defaults: { ease: 'power3.out' },
    });

    tl.to(`.${styles.mark}`, { opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.5)' }, 0)
      .to(`.${styles.headlineLine} span`, { y: '0%', duration: 1.0, stagger: 0.12, ease: 'power4.out' }, 0.25)
      .to(`.${styles.subline}`, { opacity: 1, y: 0, duration: 0.8 }, 0.85)
      .to(`.${styles.cta}`, { opacity: 1, y: 0, duration: 0.7 }, 1.0)
      .to(`.${styles.divider}`, { opacity: 1, scaleX: 1, duration: 1.0, ease: 'power2.inOut' }, 1.1)
      .to(`.${styles.col}`, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 1.3)
      .to(`.${styles.bottomRow}`, { opacity: 1, duration: 0.7 }, 1.7);

    if (reduced) {
      tl.scrollTrigger?.kill();
      gsap.set(`.${styles.mark}`, { opacity: 1, scale: 1 });
      gsap.set(`.${styles.headlineLine} span`, { y: '0%' });
      gsap.set([`.${styles.subline}`, `.${styles.cta}`, `.${styles.col}`, `.${styles.bottomRow}`], { opacity: 1, y: 0 });
      gsap.set(`.${styles.divider}`, { opacity: 1, scaleX: 1 });
    }

    // Cursor-reactive glow
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (isFine && !reduced) {
      const glow = glowRef.current!;
      let gx = window.innerWidth / 2, gy = window.innerHeight / 2;
      let cx = gx, cy = gy;
      footer.addEventListener('mousemove', (e) => {
        const rect = footer.getBoundingClientRect();
        gx = e.clientX - rect.left;
        gy = e.clientY - rect.top;
      });
      gsap.ticker.add(() => {
        cx += (gx - cx) * 0.05;
        cy += (gy - cy) * 0.05;
        gsap.set(glow, { x: cx, y: cy });
      });
    }

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer} ref={footerRef} id="footer">
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.bgGlow} aria-hidden="true" />
      <div className={styles.cursorGlow} ref={glowRef} aria-hidden="true" />

      {/* Closing scene */}
      <div className={styles.scene}>
        <AavasMark
          width={54}
          height={64}
          className={styles.mark}
        />

        <h2 className={`${styles.headline} text-display-xl`} id="footer-headline">
          <span className={styles.headlineLine}>
            <span>Find Your</span>
          </span>
          <span className={styles.headlineLine}>
            <span className="text-gradient">Perfect Home.</span>
          </span>
        </h2>

        <p className={styles.subline}>
          Whenever you&apos;re ready to stop searching, AAVAS will be here.
        </p>

      </div>

      {/* Lower footer */}
      <div className={styles.base}>
        <div className={styles.divider} />

        <div className={styles.columns}>
          {/* Brand col */}
          <div className={`${styles.col} ${styles.brandCol}`}>
            <div className={styles.wordmark}>AAVAS</div>
            <p>A curated collection of exceptional homes — real estate, reconsidered.</p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div className={styles.col} key={title}>
              <div className={styles.colTitle}>{title}</div>
              <ul>
                {links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={styles.colLink}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottomRow} id="footer-bottom">
          <div className={styles.legal}>
            <span>© 2026 AAVAS. All rights reserved.</span>
            <Link href="/help/privacy" className={styles.legalLink}>Privacy</Link>
            <Link href="/help/terms" className={styles.legalLink}>Terms</Link>
          </div>

          <button className={styles.backTop} onClick={scrollTop} aria-label="Back to top">
            Back to top
            <span className={styles.ring}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="12" height="12">
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
