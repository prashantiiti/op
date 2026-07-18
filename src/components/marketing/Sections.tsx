'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Sections.module.css';

gsap.registerPlugin(ScrollTrigger);

// ─── Featured Brokers ─────────────────────────────────────────────────────────
const brokers = [
  { name: 'Rahul Mehta', city: 'Mumbai', listings: 48, rating: 4.9, specialty: 'Luxury Residential' },
  { name: 'Priya Sharma', city: 'Bengaluru', listings: 36, rating: 4.8, specialty: 'Premium Apartments' },
  { name: 'Arjun Nair', city: 'Delhi NCR', listings: 52, rating: 4.9, specialty: 'Villas & Estates' },
  { name: 'Divya Kapoor', city: 'Hyderabad', listings: 29, rating: 4.7, specialty: 'Penthouses' },
  { name: 'Sanjay Reddy', city: 'Chennai', listings: 41, rating: 4.8, specialty: 'Sea-facing Homes' },
];

export function FeaturedBrokersSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    gsap.fromTo(`.${styles.brokerCard}`,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true }
      }
    );
  }, []);

  return (
    <section className={`section ${styles.section}`} ref={sectionRef} id="featured-brokers">
      <div className="container">
        <div className={styles.sectionHead}>
          <p className={`text-eyebrow ${styles.eyebrow}`}>Verified Professionals</p>
          <h2 className={`text-display-lg ${styles.sectionTitle}`}>
            Our Top <span className="text-gradient">Brokers</span>
          </h2>
          <p className={styles.sectionDesc}>
            Every broker on AAVAS is verified, rated, and trusted by hundreds of home seekers.
          </p>
        </div>

        <div className={styles.brokerScroll}>
          {brokers.map((b) => (
            <Link href={`/brokers/${b.name.toLowerCase().replace(' ', '-')}`} key={b.name} className={styles.brokerCard}>
              <div className={styles.brokerAvatar}>
                {b.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className={styles.brokerInfo}>
                <div className={styles.brokerName}>{b.name}</div>
                <div className={styles.brokerCity}>{b.city}</div>
                <div className={styles.brokerSpecialty}>{b.specialty}</div>
              </div>
              <div className={styles.brokerStats}>
                <div className={styles.statItem}>
                  <span className={styles.statVal}>{b.listings}</span>
                  <span className={styles.statLbl}>Listings</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statVal}>{b.rating}</span>
                  <span className={styles.statLbl}>Rating</span>
                </div>
              </div>
              <div className={styles.brokerBadge}>
                <svg viewBox="0 0 24 24" fill="none" stroke="#4CC98A" strokeWidth="2" width="10" height="10">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Verified
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.viewAll}>
          <Link href="/brokers" className="btn btn-ghost">View All Brokers</Link>
        </div>
      </div>
    </section>
  );
}

// ─── Featured Properties ───────────────────────────────────────────────────────
const properties = [
  { title: '4 BHK Sea-View Penthouse', location: 'Worli, Mumbai', type: 'Penthouse', status: 'Ready', broker: 'Rahul Mehta', bhk: 4, area: '4,200 sqft' },
  { title: '3 BHK Premium Villa', location: 'Whitefield, Bengaluru', type: 'Villa', status: 'Ready', broker: 'Priya Sharma', bhk: 3, area: '3,800 sqft' },
  { title: '5 BHK Golf Estate', location: 'DLF Golf Links, Gurugram', type: 'Estate', status: 'Under Construction', broker: 'Arjun Nair', bhk: 5, area: '6,100 sqft' },
  { title: '3 BHK Sky Apartment', location: 'Jubilee Hills, Hyderabad', type: 'Apartment', status: 'Ready', broker: 'Divya Kapoor', bhk: 3, area: '2,600 sqft' },
  { title: '4 BHK Marina Residence', location: 'Boat Club Road, Chennai', type: 'Apartment', status: 'Ready', broker: 'Sanjay Reddy', bhk: 4, area: '3,200 sqft' },
  { title: '6 BHK Heritage Bungalow', location: 'Malabar Hill, Mumbai', type: 'Estate', status: 'Ready', broker: 'Rahul Mehta', bhk: 6, area: '8,400 sqft' },
];

export function FeaturedPropertiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    gsap.fromTo(`.${styles.propCard}`,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', once: true }
      }
    );
  }, []);

  return (
    <section className={`section ${styles.section} ${styles.sectionDark}`} ref={sectionRef} id="featured-properties">
      <div className="container">
        <div className={styles.sectionHead}>
          <p className="text-eyebrow">Curated Inventory</p>
          <h2 className={`text-display-lg ${styles.sectionTitle}`}>
            Exceptional <span className="text-gradient">Homes</span>
          </h2>
          <p className={styles.sectionDesc}>
            Hand-picked, verified, and ready for those who know what they want.
          </p>
        </div>

        <div className={styles.propGrid}>
          {properties.map((p) => (
            <Link href="/properties" key={p.title} className={styles.propCard}>
              <div className={styles.propImagePlaceholder} aria-hidden="true">
                <div className={styles.propGradient} />
                <div className={styles.propOverlay}>
                  <span className={`tag ${p.status === 'Ready' ? 'tag-green' : 'tag-mist'}`}>
                    {p.status}
                  </span>
                </div>
              </div>
              <div className={styles.propBody}>
                <div className={styles.propType}>{p.type} · {p.area}</div>
                <div className={styles.propTitle}>{p.title}</div>
                <div className={styles.propLocation}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="13" height="13">
                    <path d="M12 2C8 2 5 5.5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.5-3-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                  {p.location}
                </div>
                <div className={styles.propFooter}>
                  <div className={styles.propBroker}>
                    <div className={styles.propBrokerAvatar}>{p.broker[0]}</div>
                    {p.broker}
                  </div>
                  <div className={styles.propBhk}>{p.bhk} BHK</div>
                </div>
                <div className={styles.propCta}>
                  <button className="btn btn-ghost btn-sm" onClick={(e) => e.preventDefault()}>View Details</button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.viewAll}>
          <Link href="/properties" className="btn btn-primary">Browse All Properties</Link>
        </div>
      </div>
    </section>
  );
}

// ─── Why AAVAS ─────────────────────────────────────────────────────────────────
const whyItems = [
  {
    icon: '✓',
    title: 'Verified Brokers',
    desc: 'Every broker undergoes thorough verification. You only connect with trusted professionals.',
  },
  {
    icon: '◈',
    title: 'No Pricing Games',
    desc: 'We never show prices publicly. Enquire directly and get honest, real conversations.',
  },
  {
    icon: '◉',
    title: 'Curated Inventory',
    desc: 'No clutter, no spam listings. Only premium, hand-selected properties make the cut.',
  },
  {
    icon: '⊕',
    title: 'Pan-India Reach',
    desc: 'From Mumbai to Chennai, Bengaluru to Delhi NCR — we cover every premium market.',
  },
];

export function WhyAavasSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    gsap.fromTo(`.${styles.whyCard}`,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true }
      }
    );
  }, []);

  return (
    <section className={`section ${styles.section}`} ref={sectionRef} id="why-aavas">
      <div className="container">
        <div className={styles.sectionHead}>
          <p className="text-eyebrow">Why AAVAS</p>
          <h2 className={`text-display-lg ${styles.sectionTitle}`}>
            Real Estate, <span className="text-gradient">Reconsidered</span>
          </h2>
        </div>

        <div className={styles.whyGrid}>
          {whyItems.map((item) => (
            <div key={item.title} className={styles.whyCard}>
              <div className={styles.whyIcon}>{item.icon}</div>
              <h3 className={styles.whyTitle}>{item.title}</h3>
              <p className={styles.whyDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ──────────────────────────────────────────────────────────────
const steps = [
  { num: '01', title: 'Search', desc: 'Browse by state and city. Filter by property type and configuration.' },
  { num: '02', title: 'Shortlist', desc: 'Save your favourite homes. Compare configurations side by side.' },
  { num: '03', title: 'Connect', desc: 'Login to unlock broker contact details and schedule a visit.' },
  { num: '04', title: 'Visit', desc: 'Tour the property with your verified broker at your convenience.' },
  { num: '05', title: 'Move In', desc: 'Close the deal and start your new chapter with confidence.' },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    gsap.fromTo(`.${styles.step}`,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', once: true }
      }
    );
    // Animate the progress line
    gsap.fromTo(`.${styles.stepLine}`,
      { scaleX: 0 },
      {
        scaleX: 1, duration: 1.5, ease: 'power2.inOut',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', once: true }
      }
    );
  }, []);

  return (
    <section className={`section ${styles.section} ${styles.sectionDark}`} ref={sectionRef} id="how-it-works">
      <div className="container">
        <div className={styles.sectionHead}>
          <p className="text-eyebrow">The Process</p>
          <h2 className={`text-display-lg ${styles.sectionTitle}`}>
            How <span className="text-gradient">It Works</span>
          </h2>
        </div>

        <div className={styles.stepsWrap}>
          <div className={styles.stepLine} aria-hidden="true" />
          {steps.map((s) => (
            <div key={s.num} className={styles.step}>
              <div className={styles.stepNum}>{s.num}</div>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Become a Broker ───────────────────────────────────────────────────────────
const brokerStats = [
  { val: '2,400+', label: 'Properties Listed' },
  { val: '38', label: 'Cities Covered' },
  { val: '180+', label: 'Avg. Monthly Leads' },
  { val: '99%', label: 'Broker Satisfaction' },
];

export function BecomeBrokerSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', once: true },
      defaults: { ease: 'power3.out' }
    });
    tl.fromTo(`.${styles.brokerStatItem}`,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }
    ).fromTo(`.${styles.brokerCopy}`,
      { opacity: 0, x: 40 },
      { opacity: 1, x: 0, duration: 0.9 }, 0.2
    );
  }, []);

  return (
    <section className={`section ${styles.section} ${styles.brokerSection}`} ref={sectionRef} id="become-broker">
      <div className="container">
        <div className={styles.brokerSplit}>
          <div className={styles.brokerLeft}>
            {brokerStats.map((s) => (
              <div key={s.val} className={styles.brokerStatItem}>
                <div className={styles.brokerStatVal}>{s.val}</div>
                <div className={styles.brokerStatLbl}>{s.label}</div>
              </div>
            ))}
          </div>

          <div className={`${styles.brokerCopy} ${styles.brokerRight}`}>
            <p className="text-eyebrow">For Professionals</p>
            <h2 className={`text-display-lg ${styles.sectionTitle}`}>
              List Your Properties on <span className="text-gradient">AAVAS</span>
            </h2>
            <p className={styles.sectionDesc}>
              Join India&apos;s most premium real estate network. Reach serious buyers, not tyre-kickers.
              Get verified, get listed, get leads.
            </p>
            <Link href="/become-a-broker" className="btn btn-primary" data-magnetic>
              Become a Broker Partner
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ──────────────────────────────────────────────────────────────
const testimonials = [
  { quote: 'AAVAS made what seemed impossible — finding a sea-view penthouse in South Mumbai — feel completely effortless.', name: 'Kavya Iyer', city: 'Mumbai', type: 'Penthouse Buyer' },
  { quote: 'The broker was verified, punctual, and actually knew what I needed. No wasted visits, no misleading listings.', name: 'Rohan Verma', city: 'Bengaluru', type: 'Villa Buyer' },
  { quote: 'I had three requirements. AAVAS found me a property that ticked all of them within two weeks. Remarkable.', name: 'Neha Singh', city: 'Delhi NCR', type: 'Apartment Buyer' },
  { quote: 'As someone relocating from abroad, the trust I needed was paramount. AAVAS delivered it completely.', name: 'Vikram Bose', city: 'Hyderabad', type: 'Estate Buyer' },
];

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);

  const goTo = (idx: number) => {
    const track = trackRef.current!;
    const cards = track.querySelectorAll<HTMLElement>(`.${styles.testimonialCard}`);
    activeRef.current = idx;
    gsap.to(track, { x: -idx * (cards[0].offsetWidth + 24), duration: 0.6, ease: 'power3.out' });
    cards.forEach((c, i) => c.classList.toggle(styles.activeCard, i === idx));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const next = (activeRef.current + 1) % testimonials.length;
      goTo(next);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={`section ${styles.section}`} id="testimonials">
      <div className="container">
        <div className={styles.sectionHead}>
          <p className="text-eyebrow">Client Stories</p>
          <h2 className={`text-display-lg ${styles.sectionTitle}`}>
            Heard From Our <span className="text-gradient">Clients</span>
          </h2>
        </div>

        <div className={styles.testimonialViewport}>
          <div className={styles.testimonialTrack} ref={trackRef}>
            {testimonials.map((t, i) => (
              <div key={t.name} className={`${styles.testimonialCard} ${i === 0 ? styles.activeCard : ''}`}>
                <div className={styles.quoteIcon}>"</div>
                <p className={styles.quoteText}>{t.quote}</p>
                <div className={styles.quoteMeta}>
                  <div className={styles.quoteAvatar}>{t.name[0]}</div>
                  <div>
                    <div className={styles.quoteName}>{t.name}</div>
                    <div className={styles.quoteSub}>{t.city} · {t.type}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.testimonialDots}>
          {testimonials.map((_, i) => (
            <button key={i} className={styles.dot} onClick={() => goTo(i)} aria-label={`Testimonial ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
const faqs = [
  { q: 'Why do I need to login to see contact details?', a: 'AAVAS is a curated platform. Login ensures brokers receive serious inquiries and your personal details stay protected. Registration takes under 60 seconds.' },
  { q: 'Why aren\'t property prices shown publicly?', a: 'Premium real estate is not a price-first decision. Prices vary based on floor, view, configuration, and negotiation — a number without context misleads. Our brokers give you honest, contextual pricing in direct conversation.' },
  { q: 'How are brokers verified?', a: 'Every broker submits government-issued ID, RERA registration, and professional references. Our team verifies each application manually before any listing goes live.' },
  { q: 'How does the State → City → Property flow work?', a: 'Select your state, then narrow to a city. You\'ll see available properties and the brokers active in that market. Click any property to see full details; contact info unlocks after a free login.' },
  { q: 'Can I search across all of India at once?', a: 'Yes — the all-India browse page shows curated highlights from every market. But for the best experience, we recommend narrowing to your preferred city for more relevant results.' },
];

export function FAQSection() {
  const openRef = useRef<number | null>(null);
  const forceUpdate = useRef(() => {});

  return (
    <section className={`section ${styles.section} ${styles.sectionDark}`} id="faq">
      <div className="container">
        <div className={styles.sectionHead}>
          <p className="text-eyebrow">Questions</p>
          <h2 className={`text-display-lg ${styles.sectionTitle}`}>
            Frequently <span className="text-gradient">Asked</span>
          </h2>
        </div>

        <div className={styles.faqWrap}>
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} index={i} openRef={openRef} onToggle={() => forceUpdate.current()} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ q, a, index, openRef, onToggle }: {
  q: string; a: string; index: number;
  openRef: React.MutableRefObject<number | null>;
  onToggle: () => void;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const isOpen = openRef.current === index;

  const toggle = () => {
    const wasOpen = openRef.current === index;
    openRef.current = wasOpen ? null : index;

    // Close all
    document.querySelectorAll<HTMLDivElement>('[data-faq-body]').forEach((el) => {
      gsap.to(el, { height: 0, duration: 0.4, ease: 'power2.inOut' });
    });

    // Open this one
    if (!wasOpen && bodyRef.current) {
      gsap.set(bodyRef.current, { height: 'auto' });
      const h = bodyRef.current.offsetHeight;
      gsap.fromTo(bodyRef.current, { height: 0 }, { height: h, duration: 0.4, ease: 'power2.out' });
    }

    onToggle();
  };

  return (
    <div className={styles.faqItem}>
      <button className={styles.faqQ} onClick={toggle} aria-expanded={isOpen} id={`faq-${index}`}>
        {q}
        <span className={`${styles.faqChevron} ${isOpen ? styles.faqOpen : ''}`} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
      <div ref={bodyRef} data-faq-body className={styles.faqBody} style={{ height: 0, overflow: 'hidden' }}>
        <p className={styles.faqA}>{a}</p>
      </div>
    </div>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
export function ContactSection() {
  return (
    <section className={`section ${styles.section}`} id="contact">
      <div className="container">
        <div className={styles.contactWrap}>
          <div className={styles.contactLeft}>
            <p className="text-eyebrow">Get in Touch</p>
            <h2 className={`text-display-lg ${styles.sectionTitle}`}>
              Let&apos;s Find Your <span className="text-gradient">Home</span>
            </h2>
            <p className={styles.sectionDesc}>
              Drop us a message and a member of the AAVAS team will reach out within 24 hours.
            </p>
            <div className={styles.contactInfo}>
              <div className={styles.contactInfoItem}>
                <span className={styles.contactInfoLabel}>Email</span>
                <a href="mailto:getaavas@gmail.com" className={styles.contactInfoVal}>getaavas@gmail.com</a>
              </div>
              <div className={styles.contactInfoItem}>
                <span className={styles.contactInfoLabel}>Pan-India</span>
                <span className={styles.contactInfoVal}>Mumbai · Delhi · Bengaluru · Chennai · Hyderabad</span>
              </div>
            </div>
          </div>

          <form className={styles.contactForm} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.formRow}>
              <input className="input" type="text" placeholder="Your name" aria-label="Name" required />
            </div>
            <div className={styles.formRow}>
              <input className="input" type="tel" placeholder="Phone number" aria-label="Phone" required />
            </div>
            <div className={styles.formRow}>
              <input className="input" type="email" placeholder="Email address" aria-label="Email" />
            </div>
            <div className={styles.formRow}>
              <textarea className={`input ${styles.textarea}`} placeholder="Tell us what you're looking for…" aria-label="Message" rows={4} />
            </div>
            <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>
              Send Enquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
