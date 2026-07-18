'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import styles from './Hero.module.css';

const allStates = [
  { name: 'Andhra Pradesh', slug: 'andhra-pradesh' },
  { name: 'Arunachal Pradesh', slug: 'arunachal-pradesh' },
  { name: 'Assam', slug: 'assam' },
  { name: 'Bihar', slug: 'bihar' },
  { name: 'Chhattisgarh', slug: 'chhattisgarh' },
  { name: 'Goa', slug: 'goa' },
  { name: 'Gujarat', slug: 'gujarat' },
  { name: 'Haryana', slug: 'haryana' },
  { name: 'Himachal Pradesh', slug: 'himachal-pradesh' },
  { name: 'Jharkhand', slug: 'jharkhand' },
  { name: 'Karnataka', slug: 'karnataka' },
  { name: 'Kerala', slug: 'kerala' },
  { name: 'Madhya Pradesh', slug: 'madhya-pradesh' },
  { name: 'Maharashtra', slug: 'maharashtra' },
  { name: 'Manipur', slug: 'manipur' },
  { name: 'Meghalaya', slug: 'meghalaya' },
  { name: 'Mizoram', slug: 'mizoram' },
  { name: 'Nagaland', slug: 'nagaland' },
  { name: 'Odisha', slug: 'odisha' },
  { name: 'Punjab', slug: 'punjab' },
  { name: 'Rajasthan', slug: 'rajasthan' },
  { name: 'Sikkim', slug: 'sikkim' },
  { name: 'Tamil Nadu', slug: 'tamil-nadu' },
  { name: 'Telangana', slug: 'telangana' },
  { name: 'Tripura', slug: 'tripura' },
  { name: 'Uttar Pradesh', slug: 'uttar-pradesh' },
  { name: 'Uttarakhand', slug: 'uttarakhand' },
  { name: 'West Bengal', slug: 'west-bengal' },

  { name: 'Andaman and Nicobar Islands', slug: 'andaman-and-nicobar-islands' },
  { name: 'Chandigarh', slug: 'chandigarh' },
  { name: 'Dadra and Nagar Haveli and Daman and Diu', slug: 'dadra-and-nagar-haveli-and-daman-and-diu' },
  { name: 'Delhi NCR', slug: 'delhi-ncr' },
  { name: 'Jammu and Kashmir', slug: 'jammu-and-kashmir' },
  { name: 'Ladakh', slug: 'ladakh' },
  { name: 'Lakshadweep', slug: 'lakshadweep' },
  { name: 'Puducherry', slug: 'puducherry' },
];

const stateData = [
  { slug: 'maharashtra', cities: ['Mumbai', 'Pune', 'Nagpur'] },
  { slug: 'delhi-ncr', cities: ['New Delhi', 'Gurugram', 'Noida'] },
  { slug: 'karnataka', cities: ['Bengaluru', 'Mysuru'] },
  { slug: 'telangana', cities: ['Hyderabad', 'Warangal'] },
  { slug: 'tamil-nadu', cities: ['Chennai', 'Coimbatore'] },
  { slug: 'gujarat', cities: ['Ahmedabad', 'Surat'] },
  { slug: 'uttar-pradesh', cities: ['Noida', 'Lucknow', 'Ghaziabad'] },
  { slug: 'west-bengal', cities: ['Kolkata', 'Siliguri'] },
  { slug: 'rajasthan', cities: ['Jaipur', 'Udaipur'] },
  { slug: 'kerala', cities: ['Kochi', 'Thiruvananthapuram'] },
  { slug: 'punjab', cities: ['Ludhiana', 'Amritsar'] },
  { slug: 'goa', cities: ['Panaji', 'North Goa'] },
];

export function Hero() {
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const [search, setSearch] = useState('');

  const [searchMode, setSearchMode] = useState<'state' | 'city'>('state');

  const [activeSuggestion, setActiveSuggestion] = useState(0);

  const selectedStateData = stateData.find(
    (state) => state.slug === selectedState
  );

  const suggestions = useMemo(() => {
    if (search.trim() === '') return [];

    if (searchMode === 'state') {
      return allStates.filter((state) =>
        state.name.toLowerCase().startsWith(search.toLowerCase())
      );
    }

    if (!selectedStateData) return [];

    return selectedStateData.cities.filter((city) =>
      city.toLowerCase().startsWith(search.toLowerCase())
    );
  }, [search, searchMode, selectedStateData]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFine = window.matchMedia('(pointer: fine)').matches;

    // Canvas gradient-mesh background
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let w: number, h: number, dpr: number;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resize);
    resize();

    const orbs = [
      { x: 0.25, y: 0.35, r: 0.55, hue: [76, 201, 138] as [number,number,number], speed: 0.00012, offset: 0 },
      { x: 0.75, y: 0.6,  r: 0.62, hue: [31, 122, 108] as [number,number,number], speed: 0.00009, offset: 2 },
      { x: 0.5,  y: 0.2,  r: 0.4,  hue: [18, 32,  30]  as [number,number,number], speed: 0.00015, offset: 4 },
    ];

    function drawFrame(t: number) {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#0e1413';
      ctx.fillRect(0, 0, w, h);
      orbs.forEach((o) => {
        const drift = Math.sin(t * o.speed + o.offset) * 0.06;
        const cx = (o.x + drift) * w;
        const cy = (o.y + Math.cos(t * o.speed + o.offset) * 0.05) * h;
        const radius = o.r * Math.max(w, h);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `rgba(${o.hue[0]},${o.hue[1]},${o.hue[2]},0.35)`);
        grad.addColorStop(1, `rgba(${o.hue[0]},${o.hue[1]},${o.hue[2]},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });
    }

    let raf: number;
    if (!reduced) {
      const loop = (t: number) => { drawFrame(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    } else {
      drawFrame(0);
    }

    // Cursor-reactive parallax
    if (isFine) {
      window.addEventListener('mousemove', (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        gsap.to(canvas, { x: nx * 18, y: ny * 12, duration: 1.2, ease: 'power2.out' });
        gsap.to(glowRef.current, { x: e.clientX, y: e.clientY, duration: 0.8, ease: 'power2.out' });
      });
    }

    // Entrance animation
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (!reduced) {
      tl.to('#hero-eyebrow', { opacity: 1, duration: 0.7 }, 0.15)
        .to('#hero-headline .line-wrap > span', { y: '0%', duration: 1.05, stagger: 0.12, ease: 'power4.out' }, 0.3)
        .to('#hero-copy', { opacity: 1, y: 0, duration: 0.8 }, 0.9)
        .to('#hero-search', { opacity: 1, y: 0, duration: 0.9 }, 1.05)
        .to('#hero-actions', { opacity: 1, y: 0, duration: 0.8 }, 1.25)
        .to('#hero-scroll', { opacity: 1, duration: 0.8 }, 1.5);
    } else {
      gsap.set(['#hero-eyebrow', '#hero-copy', '#hero-search', '#hero-actions', '#hero-scroll'], { opacity: 1, y: 0 });
      gsap.set('#hero-headline .line-wrap > span', { y: '0%' });
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className={styles.hero} id="hero" aria-label="Hero section">
      {/* Background */}
      <div className={styles.bg} aria-hidden="true">
        <canvas ref={canvasRef} className={styles.canvas} />
      </div>
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.cursorGlow} ref={glowRef} aria-hidden="true" />

      {/* Content */}
      <div className={styles.content}>
        <p className={styles.eyebrow} id="hero-eyebrow">
          Aavas — Real Estate, Reconsidered
        </p>

        <h1 className={styles.headline} id="hero-headline">
          <span className="line-wrap"><span>Find Your</span></span>
          <span className="line-wrap"><span className="text-gradient">Perfect Home.</span></span>
        </h1>

        <p className={styles.copy} id="hero-copy">
          A curated collection of exceptional homes, found for those who no longer wish to search.
        </p>

        {/* Search Module */}
        <form
          className={styles.searchModule}
          id="hero-search"
          onSubmit={(e) => e.preventDefault()}
        >

          {searchMode === 'city' ? (
            <button
              type="button"
              className={styles.changeState}
              onClick={() => {
                setSelectedState('');
                setSelectedCity('');
                setSearch('');
                setSearchMode('state');
              }}
            >
              Change State
            </button>
          ) : (
            <select
              className={styles.searchSelect}
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedCity('');
                setSearch('');
                setSearchMode('city');
              }}
            >
              <option value="">Select State</option>

              {allStates.map((state) => (
                <option key={state.slug} value={state.slug}>
                  {state.name}
                </option>
              ))}
            </select>
          )}

          <div className={styles.searchField}>
            <svg
              className={styles.searchIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>

            <input
              className={styles.searchInput}
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveSuggestion(0);
              }}
              onKeyDown={(e) => {
                if (!suggestions.length) return;

                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setActiveSuggestion((prev) =>
                    prev < suggestions.length - 1 ? prev + 1 : prev
                  );
                }

                if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActiveSuggestion((prev) =>
                    prev > 0 ? prev - 1 : 0
                  );
                }

                if (e.key === 'Enter') {
                  e.preventDefault();

                  const item = suggestions[activeSuggestion];

                  if (!item) return;

                  if (searchMode === 'state') {
                    const state = item as (typeof allStates)[number];

                    setSelectedState(state.slug);
                    setSelectedCity('');
                    setSearch('');
                    setSearchMode('city');
                  } else {
                    setSelectedCity(item as string);
                    setSearch(item as string);
                  }
                }
              }}
              placeholder={
                searchMode === 'state'
                  ? 'Search State...'
                  : 'Search City...'
              }
            />
          </div>

          <button
            className={styles.searchSubmit}
            type="submit"
            disabled={!selectedCity}
          >
            Search
          </button>

        </form>

        {search.trim() !== '' && suggestions.length > 0 && (
          <div className={styles.suggestionBox}>
            {suggestions.map((item, index) => {
              const label =
                searchMode === 'state'
                  ? (item as (typeof allStates)[number]).name
                  : (item as string);

              return (
                <button
                  key={label}
                  type="button"
                  className={`${styles.suggestionItem} ${
                    activeSuggestion === index ? styles.activeSuggestion : ''
                  }`}
                  onClick={() => {
                    if (searchMode === 'state') {
                      const state = item as (typeof allStates)[number];

                      setSelectedState(state.slug);
                      setSelectedCity('');
                      setSearch('');
                      setSearchMode('city');
                    } else {
                      setSelectedCity(item as string);
                      setSearch(item as string);
                    }
                  }}
                >
                  📍 {label}
                </button>
              );
            })}
          </div>
        )}

        {/* Actions */}
        <div className={styles.actions} id="hero-actions">
          <Link href="/properties" className="btn btn-primary" data-magnetic>
            Explore Properties
          </Link>
          
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} id="hero-scroll" aria-hidden="true">
        <span className={styles.scrollLabel}>Scroll</span>
        <div className="scroll-line">
          <div className="runner" />
        </div>
      </div>
    </section>
  );
}
