'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './AppLoader.module.css';

export function AppLoader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const pinOutlineRef = useRef<SVGPathElement>(null);
  const pinFillRef = useRef<SVGPathElement>(null);
  const houseRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only play once per session
    if (sessionStorage.getItem('aavas-loaded')) {
      if (loaderRef.current) loaderRef.current.style.display = 'none';
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loader = loaderRef.current!;
    const pinOutline = pinOutlineRef.current!;
    const pinFill = pinFillRef.current!;
    const house = houseRef.current!;
    const glow = glowRef.current!;
    const wordmark = wordmarkRef.current!;
    const tagline = taglineRef.current!;
    const percent = percentRef.current!;
    const progress = progressRef.current!;
    const readout = readoutRef.current!;
    const letters = wordmark.querySelectorAll('span');
    const windows = loader.querySelectorAll<SVGRectElement>('.window-cell');

    const pinLength = pinOutline.getTotalLength();
    pinOutline.style.strokeDasharray = String(pinLength);
    pinOutline.style.strokeDashoffset = String(pinLength);

    if (reduced) {
      gsap.set([pinOutline], { opacity: 0 });
      gsap.set(pinFill, { opacity: 1 });
      gsap.set(house, { opacity: 1 });
      gsap.set(windows, { opacity: 1 });
      gsap.set(letters, { opacity: 1, y: 0 });
      gsap.set(tagline, { opacity: 1, y: 0 });
      gsap.set([glow, readout, percent], { opacity: 1 });
      progress.style.setProperty('--p', '100');
      percent.textContent = '100';
      setTimeout(() => {
        gsap.to(loader, { opacity: 0, duration: 0.6, onComplete: () => {
          loader.style.display = 'none';
          sessionStorage.setItem('aavas-loaded', '1');
        }});
      }, 800);
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onUpdate: () => {
        const p = Math.round(tl.progress() * 100);
        percent.textContent = String(p).padStart(2, '0');
        progress.style.setProperty('--p', String(p));
      },
      onComplete: () => {
        gsap.to(loader, {
          opacity: 0,
          duration: 0.9,
          delay: 0.5,
          ease: 'power1.inOut',
          onComplete: () => {
            loader.style.display = 'none';
            sessionStorage.setItem('aavas-loaded', '1');
          }
        });
      }
    });

    tl
      .to(glow, { opacity: 1, scale: 1, duration: 1.1, ease: 'sine.out' }, 0)
      .to(readout, { opacity: 1, duration: 0.6 }, 0.15)
      .to(percent, { opacity: 1, duration: 0.6 }, 0.15)
      .to(pinOutline, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 0.3)
      .to(pinFill, { opacity: 1, duration: 0.6, ease: 'power1.in' }, 1.65)
      .to(pinOutline, { opacity: 0, duration: 0.6 }, 1.65)
      .to(house, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.4)' }, 1.95)
      .to(windows[0], { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, 2.35)
      .to(windows[1], { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, 2.42)
      .to(windows[2], { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, 2.49)
      .to(windows[3], { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, 2.56)
      .to(wordmark, { letterSpacing: '0.01em', duration: 1.1, ease: 'power3.out' }, 2.85)
      .to(letters, { opacity: 1, y: 0, duration: 0.7, stagger: 0.045, ease: 'power2.out' }, 2.85)
      .to(tagline, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 3.55)
      .to({}, { duration: 0.7 });
  }, []);

  return (
    <div className={styles.loader} ref={loaderRef} id="app-loader" aria-label="Loading AAVAS">
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.glow} ref={glowRef} aria-hidden="true" />

      <div className={styles.markStage}>
        <svg className={styles.markSvg} viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="loaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4CC98A" />
              <stop offset="100%" stopColor="#1F7A6C" />
            </linearGradient>
          </defs>
          <path ref={pinOutlineRef} id="pin-outline"
            fill="none"
            stroke="url(#loaderGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M100,18 C56,18 24,54 24,102 C24,140 52,164 78,190 L92,214 C95,220 105,220 108,214 L122,190 C148,164 176,140 176,102 C176,54 144,18 100,18 Z"
          />
          <path ref={pinFillRef} id="pin-fill"
            fill="url(#loaderGrad)"
            style={{ opacity: 0 }}
            d="M100,18 C56,18 24,54 24,102 C24,140 52,164 78,190 L92,214 C95,220 105,220 108,214 L122,190 C148,164 176,140 176,102 C176,54 144,18 100,18 Z"
          />
          <path ref={houseRef} id="house-shape"
            fill="#0A0E0D"
            style={{ opacity: 0, transformOrigin: '100px 130px' }}
            d="M100,58 L146,96 L146,102 L136,102 L136,150 L64,150 L64,102 L54,102 L54,96 Z M124,74 L124,88 L136,88 L136,74 Z"
          />
          <rect className="window-cell" x="88" y="112" width="10" height="10" rx="1.5" fill="url(#loaderGrad)" style={{ opacity: 0, transformOrigin: 'center' }} />
          <rect className="window-cell" x="102" y="112" width="10" height="10" rx="1.5" fill="url(#loaderGrad)" style={{ opacity: 0, transformOrigin: 'center' }} />
          <rect className="window-cell" x="88" y="126" width="10" height="10" rx="1.5" fill="url(#loaderGrad)" style={{ opacity: 0, transformOrigin: 'center' }} />
          <rect className="window-cell" x="102" y="126" width="10" height="10" rx="1.5" fill="url(#loaderGrad)" style={{ opacity: 0, transformOrigin: 'center' }} />
        </svg>

        <div className={styles.wordmark} ref={wordmarkRef} style={{ letterSpacing: '0.55em' }}>
          {['A','a','v','a','s'].map((l, i) => (
            <span key={i} style={{ opacity: 0, transform: 'translateY(14px)' }}>{l}</span>
          ))}
        </div>

        <div className={styles.tagline} ref={taglineRef} style={{ opacity: 0, transform: 'translateY(6px)' }}>
          Find Your Perfect Home
        </div>
      </div>

      <div className={styles.readout} ref={readoutRef} style={{ opacity: 0 }}>
        <span className={styles.dot} />
        Preparing your arrival
      </div>

      <div className={styles.percent} ref={percentRef} style={{ opacity: 0 }}>00</div>

      <div
        className={styles.progressLine}
        ref={progressRef}
        style={{ ['--p' as string]: '0' }}
      />
    </div>
  );
}
