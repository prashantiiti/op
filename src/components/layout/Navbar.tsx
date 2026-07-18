'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import styles from './Navbar.module.css';
import { AavasMark } from '@/components/icons/AavasMark';
import { useAppStore } from '@/lib/store';
import { Avatar } from '@/components/global/Avatar';
import { Dropdown } from '@/components/global/Dropdown';

const stateData: Record<string, string[]> = {
  Maharashtra:   ['Mumbai', 'Pune', 'Nagpur'],
  Karnataka:     ['Bengaluru', 'Mysuru'],
  'Delhi NCR':   ['New Delhi', 'Gurugram', 'Noida'],
  'Tamil Nadu':  ['Chennai', 'Coimbatore'],
  Telangana:     ['Hyderabad', 'Warangal'],
  Rajasthan:     ['Jaipur', 'Udaipur'],
  Gujarat:       ['Ahmedabad', 'Surat'],
  'West Bengal': ['Kolkata'],
};

const navLinks = [
  { label: 'Brokers', href: '/brokers' },
  { label: 'Story', href: '/about' },
  { label: 'Advisory', href: '/become-a-broker' },
];

interface RegistrationForm {
  name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  rera: string;
  experience: string;
  specialty: string;
}

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const router = useRouter();

  // State checks for hydration
  const [mounted, setMounted] = useState(false);
  const [openStates, setOpenStates] = useState(false);
  const [stateSearch, setStateSearch] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showForm, setShowForm]       = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData]       = useState<RegistrationForm>({
    name:'', email:'', phone:'', city:'', state:'', rera:'', experience:'', specialty:''
  });

  // Notifications dropdown active state
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Zustand Store values
  const userRole = useAppStore((state) => state.userRole);
  const currentUser = useAppStore((state) => state.currentUser);
  const currentBroker = useAppStore((state) => state.currentBroker);
  const savedPropertyIds = useAppStore((state) => state.savedPropertyIds);
  const notifications = useAppStore((state) => state.notifications);
  const markNotificationAsRead = useAppStore((state) => state.markNotificationAsRead);
  const clearAllNotifications = useAppStore((state) => state.clearAllNotifications);
  const logout = useAppStore((state) => state.logout);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpenStates(false);
      }
      if (
        notifRef.current &&
        !notifRef.current.contains(e.target as Node)
      ) {
        setNotifOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () =>
      document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const nav = navRef.current!;
    const onScroll = () => {
      nav.classList.toggle(styles.scrolled, window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredStates = Object.keys(stateData).filter((state) =>
    state.toLowerCase().includes(stateSearch.toLowerCase())
  );

  const handleFormChange = (field: keyof RegistrationForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  useEffect(() => {
    if (mobileOpen) {
      gsap.fromTo(`.${styles.drawer}`,
        { x: '100%', opacity: 0 },
        { x: '0%', opacity: 1, duration: 0.5, ease: 'power3.out' }
      );
    }
  }, [mobileOpen]);

  const handleLogoutClick = () => {
    logout();
    router.push('/');
  };

  // Avatar Dropdown options setup
  const avatarDropdownOptions = [
    {
      label: 'Dashboard',
      value: 'dashboard',
      onClick: () => {
        if (userRole === 'broker') {
          router.push('/broker');
        } else {
          router.push('/user');
        }
      },
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      )
    },
    {
      label: 'Profile',
      value: 'profile',
      onClick: () => {
        if (userRole === 'broker') {
          router.push('/broker/profile');
        } else {
          router.push('/user/profile');
        }
      },
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
        </svg>
      )
    },
    {
      label: 'Visits',
      value: 'visits',
      onClick: () => {
        if (userRole === 'broker') {
          router.push('/broker/calendar');
        } else {
          router.push('/user/visits');
        }
      },
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
        </svg>
      )
    },
    {
      label: 'Settings',
      value: 'settings',
      onClick: () => {
        if (userRole === 'broker') {
          router.push('/broker/settings');
        } else {
          router.push('/user/settings');
        }
      },
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
        </svg>
      )
    },
    {
      label: 'Help Desk',
      value: 'help',
      onClick: () => router.push('/help'),
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      )
    },
    { divider: true, label: '', value: '' },
    {
      label: 'Log out',
      value: 'logout',
      danger: true,
      onClick: handleLogoutClick,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 01-2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      )
    }
  ];

  const unreadNotifCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <nav className={styles.navbar} ref={navRef} id="navbar">
        <Link href="/" className={styles.logo} aria-label="AAVAS Home">
          <AavasMark width={22} height={26} />
          <span>AAVAS</span>
        </Link>

        <ul className={styles.links} role="list">
          {navLinks.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className={styles.link}>{l.label}</Link>
            </li>
          ))}
        </ul>

        <div className={styles.rightSide}>
          <div className={styles.actions}>
            {mounted && userRole !== 'guest' ? (
              // ── Logged In Session State ──
              <div className={styles.loggedInActions}>
                {/* Saved Properties heart link */}
                {userRole === 'user' && (
                  <Link
                    href="/user/saved-properties"
                    className={styles.navIconBtn}
                    title="Saved Properties"
                    aria-label="View saved properties"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="17" height="17">
                      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                    </svg>
                    {savedPropertyIds.length > 0 && (
                      <span className={styles.badgeCount}>{savedPropertyIds.length}</span>
                    )}
                  </Link>
                )}

                {/* Notifications Bell */}
                <div style={{ position: 'relative' }} ref={notifRef}>
                  <button
                    className={styles.navIconBtn}
                    onClick={() => setNotifOpen(!notifOpen)}
                    title="Notifications"
                    aria-label="Toggle notifications menu"
                    aria-expanded={notifOpen}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="17" height="17">
                      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
                    </svg>
                    {unreadNotifCount > 0 && <span className={styles.notifDot} />}
                  </button>

                  {notifOpen && (
                    <div className={styles.notifDropdown}>
                      <div className={styles.notifHeader}>
                        <span className={styles.notifTitle}>Notifications</span>
                        {notifications.length > 0 && (
                          <button className={styles.clearAllBtn} onClick={() => clearAllNotifications()}>
                            Clear All
                          </button>
                        )}
                      </div>
                      <div className={styles.notifList}>
                        {notifications.length === 0 ? (
                          <div className={styles.notifEmpty}>No notifications yet</div>
                        ) : (
                          notifications.map((n) => (
                            <button
                              key={n.id}
                              className={`${styles.notifItem} ${!n.read ? styles.notifItemUnread : ''}`}
                              onClick={() => {
                                markNotificationAsRead(n.id);
                                if (n.type === 'visit') router.push('/user/visits');
                                setNotifOpen(false);
                              }}
                            >
                              <div className={styles.notifItemTitle}>{n.title}</div>
                              <div className={styles.notifItemMsg}>{n.message}</div>
                              <div className={styles.notifItemTime}>{n.time}</div>
                            </button>
                          ))
                        )}
                      </div>
                      <Link href="/user/notifications" className={styles.viewAllNotifLink} onClick={() => setNotifOpen(false)}>
                        View All
                      </Link>
                    </div>
                  )}
                </div>

                {/* User Profile Avatar Dropdown */}
                <div className={styles.navAvatarWrapper}>
                  <Dropdown
                    trigger={
                      <Avatar
                        src={userRole === 'broker' ? currentBroker?.photoUrl : currentUser?.avatarUrl}
                        name={userRole === 'broker' ? currentBroker?.name || 'Broker' : currentUser?.name || 'User'}
                        size="sm"
                        status={userRole === 'broker' ? 'online' : 'none'}
                      />
                    }
                    options={avatarDropdownOptions}
                    align="right"
                  />
                </div>
              </div>
            ) : (
              // ── Guest Session State (Logged Out) ──
              <>
                <Link href="/login" className={`btn btn-ghost btn-sm ${styles.loginBtn}`}>
                  Login
                </Link>

                <button
                  className={`btn btn-primary btn-sm ${styles.brokerBtn}`}
                  onClick={() => setShowForm(true)}
                >
                  Become a Broker Partner
                </button>
              </>
            )}

            <button
              className={styles.hamburger}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className={styles.drawerOverlay} onClick={() => setMobileOpen(false)}>
          <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles.drawerClose}
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className={styles.drawerLogo}>
              <AavasMark width={28} height={34} />
              <span>AAVAS</span>
            </div>

            <ul className={styles.drawerLinks} role="list">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={styles.drawerLink} onClick={() => setMobileOpen(false)}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className={styles.drawerActions}>
              {mounted && userRole !== 'guest' ? (
                <>
                  <Link
                    href={userRole === 'broker' ? '/broker' : '/user'}
                    className="btn btn-primary"
                    onClick={() => setMobileOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    className="btn btn-ghost"
                    onClick={() => {
                      handleLogoutClick();
                      setMobileOpen(false);
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="btn btn-ghost" onClick={() => setMobileOpen(false)}>Login</Link>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setShowForm(true);
                      setMobileOpen(false);
                    }}
                  >
                    Become a Broker
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Broker Registration Modal ── */}
      {showForm && (
        <div className={styles.modalOverlay} onClick={() => setShowForm(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setShowForm(false)} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>

            {submitted ? (
              <div className={styles.successState}>
                <div className={styles.successIcon}>✓</div>
                <h2 className={styles.successTitle}>Application Received!</h2>
                <p className={styles.successMsg}>
                  Thank you for applying to join the AAVAS broker network. Our team will review your application and reach out within 48 hours.
                </p>
                <button className="btn btn-primary" onClick={() => { setShowForm(false); setSubmitted(false); }}>
                  Close
                </button>
              </div>
            ) : (
              <>
                <div className={styles.modalHeader}>
                  <p className="text-eyebrow" style={{ display:'block', marginBottom:8 }}>For Professionals</p>
                  <h2 className={styles.modalTitle}>Register as a Broker</h2>
                  <p className={styles.modalDesc}>
                    Join India&apos;s most premium real estate network. Get verified, get listed, get leads.
                  </p>
                </div>
                <form className={styles.form} onSubmit={handleFormSubmit}>
                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>Full Name *</label>
                      <input className={styles.formInput} type="text" placeholder="Your full name" value={formData.name} onChange={e => handleFormChange('name', e.target.value)} required />
                    </div>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>Phone Number *</label>
                      <input className={styles.formInput} type="tel" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={e => handleFormChange('phone', e.target.value)} required />
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>Email Address *</label>
                      <input className={styles.formInput} type="email" placeholder="you@example.com" value={formData.email} onChange={e => handleFormChange('email', e.target.value)} required />
                    </div>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>RERA Registration *</label>
                      <input className={styles.formInput} type="text" placeholder="e.g. MH/REA/00001" value={formData.rera} onChange={e => handleFormChange('rera', e.target.value)} required />
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>State *</label>
                      <div className={styles.stateDropdown} ref={dropdownRef}>
                        <button type="button" className={styles.stateButton} onClick={() => setOpenStates(!openStates)}>
                          {formData.state || 'Select State'}
                          <span>▾</span>
                        </button>

                        {openStates && (
                          <div className={styles.stateMenu}>
                            <input
                              className={styles.stateSearch}
                              placeholder="Search state..."
                              value={stateSearch}
                              onChange={(e) => setStateSearch(e.target.value)}
                              autoFocus
                            />

                            <div className={styles.stateList}>
                              {filteredStates.map((state) => (
                                <button
                                  key={state}
                                  type="button"
                                  className={styles.stateItem}
                                  onClick={() => {
                                    handleFormChange('state', state);
                                    setStateSearch('');
                                    setOpenStates(false);
                                  }}
                                >
                                  {state}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>City *</label>
                      <input className={styles.formInput} type="text" placeholder="Your primary city" value={formData.city} onChange={e => handleFormChange('city', e.target.value)} required />
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>Experience</label>
                      <select className={styles.formInput} value={formData.experience} onChange={e => handleFormChange('experience', e.target.value)}>
                        <option value="">Select experience</option>
                        <option value="0-2">0–2 years</option>
                        <option value="2-5">2–5 years</option>
                        <option value="5-10">5–10 years</option>
                        <option value="10+">10+ years</option>
                      </select>
                    </div>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>Specialty</label>
                      <input className={styles.formInput} type="text" placeholder="e.g. Luxury Villas, Penthouses" value={formData.specialty} onChange={e => handleFormChange('specialty', e.target.value)} />
                    </div>
                  </div>
                  <button className={`btn btn-primary ${styles.formSubmit}`} type="submit">
                    Submit Application
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
