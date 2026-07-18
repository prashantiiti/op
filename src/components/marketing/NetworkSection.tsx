'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './NetworkSection.module.css';

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────────────────────
   Backend-ready props interface.
   Swap static defaults for API data later without any refactoring.
   ───────────────────────────────────────────────────────────────── */
export interface NetworkSectionProps {
  statesCount?: number;
  unionTerritoriesCount?: number;
  citiesCount?: number;        // displayed as "N+" automatically
  brokerLabel?: string;        // non-numeric — e.g. "Growing" or "1,200+"
}

/* ─────────────────────────────────────────────────────────────────
   Internal card shape — fully data-driven, no hardcoded UI logic
   ───────────────────────────────────────────────────────────────── */
interface StatCardConfig {
  id: string;
  icon: React.ReactNode;
  staticValue: string;         // fallback / reduced-motion display
  numericTarget: number | null; // null = skip counter animation
  suffix: string;
  label: string;
}

/* ─────────────────────────────────────────────────────────────────
   Inline SVG Icons — zero external dependencies, matches site style
   ───────────────────────────────────────────────────────────────── */
function IconStates() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6l9-3 9 3v12l-9 3-9-3z" />
      <polyline points="3 6 12 9 21 6" />
      <line x1="12" y1="9" x2="12" y2="21" />
    </svg>
  );
}

function IconUnionTerritories() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function IconCities() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="3" y1="21" x2="21" y2="21" />
      <rect x="2" y="13" width="8" height="8" />
      <rect x="14" y="9" width="8" height="12" />
      <path d="M10 21V7l7-4v6" />
    </svg>
  );
}

function IconBrokers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="7" r="3" />
      <circle cx="16" cy="7" r="3" />
      <path d="M2 20c0-3.3 2.7-6 6-6h1" />
      <path d="M22 20c0-3.3-2.7-6-6-6h-1" />
      <path d="M12 14c2 0 3.5.8 4.5 2" />
      <path d="M7.5 16C8.5 14.8 10 14 12 14" />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────
   Reusable StatCard sub-component
   ───────────────────────────────────────────────────────────────── */
interface StatCardProps {
  config: StatCardConfig;
  cardRef: (el: HTMLDivElement | null) => void;
}

function StatCard({ config, cardRef }: StatCardProps) {
  return (
    <div
      ref={cardRef}
      className={`card-glass ${styles.card}`}
      role="listitem"
      aria-label={`${config.staticValue} ${config.label}`}
    >
      {/* Hover glow overlay */}
      <div className={styles.cardGlow} aria-hidden="true" />

      {/* Icon badge */}
      <div className={styles.iconWrap} aria-hidden="true">
        {config.icon}
      </div>

      {/* Animated counter or static value */}
      <div className={styles.value}>
        {config.numericTarget !== null ? (
          <span data-counter aria-live="polite">
            0{config.suffix}
          </span>
        ) : (
          <span>{config.staticValue}</span>
        )}
      </div>

      {/* Descriptor label */}
      <p className={styles.label}>{config.label}</p>

      {/* Bottom hairline accent */}
      <div className={styles.cardAccent} aria-hidden="true" />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   Main exported section
   ───────────────────────────────────────────────────────────────── */
export function NetworkSection({
  statesCount = 28,
  unionTerritoriesCount = 8,
  citiesCount = 900,
  brokerLabel = 'Growing',
}: NetworkSectionProps) {

  const sectionRef = useRef<HTMLElement>(null);
  const headRef    = useRef<HTMLDivElement>(null);
  const cardRefs   = useRef<(HTMLDivElement | null)[]>([]);

  /* Build card configs from props */
  const cards: StatCardConfig[] = [
    {
      id: 'states',
      icon: <IconStates />,
      staticValue: String(statesCount),
      numericTarget: statesCount,
      suffix: '',
      label: 'States Covered',
    },
    {
      id: 'union-territories',
      icon: <IconUnionTerritories />,
      staticValue: String(unionTerritoriesCount),
      numericTarget: unionTerritoriesCount,
      suffix: '',
      label: 'Union Territories',
    },
    {
      id: 'cities',
      icon: <IconCities />,
      staticValue: `${citiesCount}+`,
      numericTarget: citiesCount,
      suffix: '+',
      label: 'Cities & Districts',
    },
    {
      id: 'brokers',
      icon: <IconBrokers />,
      staticValue: brokerLabel,
      numericTarget: null,       // text — no counter
      suffix: '',
      label: 'Verified Broker Network',
    },
  ];

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      /* Respect prefers-reduced-motion: show everything at once */
      gsap.set(headRef.current, { opacity: 1, y: 0 });
      gsap.set(cardRefs.current, { opacity: 1, y: 0 });
      cardRefs.current.forEach((el, i) => {
        if (!el || cards[i].numericTarget === null) return;
        const counter = el.querySelector('[data-counter]') as HTMLElement;
        if (counter) counter.textContent = cards[i].staticValue;
      });
      return;
    }

    /* ── Section heading fade-up ── */
    gsap.fromTo(
      headRef.current,
      { opacity: 0, y: 36 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      }
    );

    /* ── Cards staggered fade-up ── */
    gsap.fromTo(
      cardRefs.current,
      { opacity: 0, y: 52 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      }
    );

    /* ── Counter animations for numeric cards ── */
    cards.forEach((card, i) => {
      if (card.numericTarget === null) return;
      const el = cardRefs.current[i]?.querySelector('[data-counter]') as HTMLElement;
      if (!el) return;

      const counter = { val: 0 };
      gsap.to(counter, {
        val: card.numericTarget,
        duration: 2.2,
        ease: 'power2.out',
        delay: 0.15 + i * 0.11,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
        onUpdate() {
          el.textContent = Math.round(counter.val) + card.suffix;
        },
        onComplete() {
          el.textContent = card.staticValue;
        },
      });
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      className={`section ${styles.network}`}
      ref={sectionRef}
      id="india-network"
      aria-labelledby="network-heading"
    >
      {/* Decorative animated background orbs */}
      <div className={styles.bgOrb1} aria-hidden="true" />
      <div className={styles.bgOrb2} aria-hidden="true" />
      <div className={styles.bgOrb3} aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />

      <div className="container">

        {/* ── Section header ── */}
        <div className={styles.head} ref={headRef}>
          <p className={`text-eyebrow ${styles.eyebrow}`}>Pan-India Presence</p>
          <h2
            id="network-heading"
            className={`text-display-lg ${styles.title}`}
          >
            India&apos;s Growing{' '}
            <span className="text-gradient">Property Network</span>
          </h2>
          <p className={`text-body-lg ${styles.subtitle}`}>
            Discover verified brokers and properties across India&apos;s major
            states, union territories, cities and districts.
          </p>
        </div>

        {/* ── Stat cards ── */}
        <div
          className={styles.grid}
          role="list"
          aria-label="Network statistics"
        >
          {cards.map((card, i) => (
            <StatCard
              key={card.id}
              config={card}
              cardRef={(el) => { cardRefs.current[i] = el; }}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
