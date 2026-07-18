'use client';
import Link from 'next/link';
import styles from './dashboard.module.css';
import { BrokerSidebar } from '@/components/broker/BrokerSidebar';
import { BrokerAccessGuard } from '@/components/broker/BrokerAccessGuard';
import { MOCK_CURRENT_BROKER, MOCK_BROKER_STATE, formatMemberSince } from '@/lib/mockData';
import { useAppStore } from '@/lib/store';

const BROKER_STATE = MOCK_BROKER_STATE;

// TODO: Replace with API call — GET /api/broker/activity
const MOCK_RECENT_ACTIVITY = [
  { id: 'a1', text: 'Your listing **3BHK Villa, Sector 45** crossed 500 views.', time: '25 min ago' },
  { id: 'a2', text: 'New lead **Ananya Sharma** enquired about a property.', time: '12 min ago' },
  { id: 'a3', text: 'Your profile was viewed 14 times today.', time: '2 hrs ago' },
  { id: 'a4', text: 'Listing **Studio Flat, Whitefield** marked inactive.', time: '1 day ago' },
];

// TODO: Replace with API call — GET /api/broker/performance?range=7d
const MOCK_WEEKLY_PERFORMANCE = [
  { day: 'Mon', views: 42, leads: 2 },
  { day: 'Tue', views: 58, leads: 3 },
  { day: 'Wed', views: 51, leads: 1 },
  { day: 'Thu', views: 74, leads: 4 },
  { day: 'Fri', views: 66, leads: 3 },
  { day: 'Sat', views: 89, leads: 5 },
  { day: 'Sun', views: 96, leads: 6 },
];

const MOCK_PROFILE_VISITORS = 214;
const MOCK_PROFILE_COMPLETION = 82;
const MOCK_RATING = 4.8;

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('');
}

// Builds a smooth SVG line + area path from a series of values.
function buildChartPaths(values: number[], width: number, height: number, padTop = 12, padBottom = 26) {
  const max = Math.max(...values) * 1.15;
  const stepX = values.length > 1 ? width / (values.length - 1) : width;
  const points = values.map((v, i) => {
    const x = i * stepX;
    const y = padTop + (height - padTop - padBottom) * (1 - v / max);
    return [x, y] as const;
  });

  let linePath = `M ${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    const mx = (x0 + x1) / 2;
    linePath += ` C ${mx},${y0} ${mx},${y1} ${x1},${y1}`;
  }
  const areaPath = `${linePath} L ${points[points.length - 1][0]},${height - padBottom} L ${points[0][0]},${height - padBottom} Z`;

  return { linePath, areaPath, points };
}

function renderStars(rating: number) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    const filled = i <= Math.round(rating);
    stars.push(
      <svg key={i} viewBox="0 0 24 24" width="13" height="13" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3l2.6 5.6 6.1.6-4.6 4.2 1.3 6-5.4-3-5.4 3 1.3-6-4.6-4.2 6.1-.6L12 3z" />
      </svg>
    );
  }
  return stars;
}

// Renders inline text with **bold** segments — used for activity copy above.
function renderActivityText(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>));
}

export default function BrokerDashboard() {
  const storeProperties = useAppStore((state) => state.properties);
  const currentBroker = useAppStore((state) => state.currentBroker);
  const visits = useAppStore((state) => state.visits);

  const broker = currentBroker || MOCK_CURRENT_BROKER;
  const myProperties = storeProperties.filter((p) => p.brokerId === broker.id);
  const brokerVisits = visits.filter((v) => v.brokerId === broker.id);

  const recentLeads = brokerVisits.map((v) => {
    let status: 'new' | 'contacted' | 'closed' = 'new';
    if (v.status === 'confirmed') status = 'contacted';
    if (v.status === 'completed' || v.status === 'cancelled') status = 'closed';

    return {
      id: v.id,
      name: v.clientName,
      property: v.propertyName,
      time: `${v.date} @ ${v.time}`,
      status,
    };
  }).slice(0, 4);

  const activeCount = myProperties.filter((p) => p.active).length;
  const totalViews = myProperties.reduce((acc, p) => acc + p.views, 0);
  const todaysViews = MOCK_WEEKLY_PERFORMANCE[MOCK_WEEKLY_PERFORMANCE.length - 1].views;

  const firstName = broker.name.split(' ')[0];
  const isVerified = (broker as { verified?: boolean }).verified ?? true;
  const rating = (broker as { rating?: number }).rating ?? MOCK_RATING;
  const brokerId = (broker as { id?: string }).id ?? '—';

  const stats = [
    {
      label: 'Total Listings',
      val: String(myProperties.length),
      change: 'All time',
      muted: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="17" height="17">
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
        </svg>
      ),
    },
    {
      label: 'Active Listings',
      val: String(activeCount),
      change: `${myProperties.length - activeCount} inactive`,
      muted: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="17" height="17">
          <path d="M5 13l4 4L19 7" />
        </svg>
      ),
    },
    {
      label: 'Total Views',
      val: totalViews.toLocaleString('en-IN'),
      change: '+' + todaysViews + ' today',
      muted: false,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="17" height="17">
          <path d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
    },
    {
      label: 'Leads Received',
      val: String(brokerVisits.length),
      change: `${brokerVisits.filter((v) => v.status === 'pending').length} new`,
      muted: false,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="17" height="17">
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6" />
          <path d="M16 9.5c1.6.3 2.8 1.6 2.8 3.2M14.5 3.3a3.2 3.2 0 010 6" />
        </svg>
      ),
    },
    {
      label: 'Profile Visitors',
      val: String(MOCK_PROFILE_VISITORS),
      change: 'Last 30 days',
      muted: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="17" height="17">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
        </svg>
      ),
    },
    {
      label: 'Profile Completion',
      val: `${MOCK_PROFILE_COMPLETION}%`,
      change: MOCK_PROFILE_COMPLETION >= 80 ? 'Looking good' : 'Needs attention',
      muted: MOCK_PROFILE_COMPLETION < 80,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="17" height="17">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.2 2" />
        </svg>
      ),
    },
  ];

  const chartWidth = 680;
  const chartHeight = 200;
  const { linePath, areaPath, points } = buildChartPaths(
    MOCK_WEEKLY_PERFORMANCE.map((d) => d.views),
    chartWidth,
    chartHeight
  );

  return (
    <BrokerAccessGuard state={BROKER_STATE}>
      <div className={styles.shell}>
        <BrokerSidebar broker={broker} />

        <main className={styles.main}>
          {/* Welcome hero */}
          <div className={styles.hero}>
            <div className={styles.heroLeft}>
              <div className={styles.heroEyebrow}>{getGreeting()}</div>
              <div className={styles.heroNameRow}>
                <h1 className={styles.heroName}>{firstName}</h1>
                {isVerified && (
                  <span className={styles.verifiedBadge}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="11" height="11">
                      <path d="M9 12l2 2 4-4" />
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                    Verified
                  </span>
                )}
              </div>
              <p className={styles.heroSummary}>
                You have <strong>{activeCount} active listing{activeCount === 1 ? '' : 's'}</strong> and received{' '}
                <strong>{todaysViews} views</strong> today.
              </p>
            </div>
            <div className={styles.heroActions}>
              <Link href="/broker/add-property" className="btn btn-primary btn-sm">
                + Add Property
              </Link>
            </div>
          </div>

          {/* Stats grid */}
          <div className={styles.statsGrid}>
            {stats.map((s) => (
              <div key={s.label} className={styles.statCard}>
                <div className={styles.statCardTop}>
                  <div className={styles.statCardLabel}>{s.label}</div>
                  <div className={styles.statIcon}>{s.icon}</div>
                </div>
                <div className={styles.statCardVal}>{s.val}</div>
                <div className={`${styles.statCardChange} ${s.muted ? styles.statCardChangeMuted : ''}`}>{s.change}</div>
              </div>
            ))}
          </div>

          {/* Performance analytics */}
          <div className={styles.section}>
            <div className={styles.chartCard}>
              <div className={styles.chartHeader}>
                <div>
                  <div className={styles.chartTitle}>Performance Analytics</div>
                  <div className={styles.chartSub}>Views and leads over the last 7 days</div>
                </div>
                <div className={styles.chartLegend}>
                  <span className={styles.legendItem}>
                    <span className={styles.legendDot} style={{ background: 'var(--accent, #4CC98A)' }} />
                    Views
                  </span>
                </div>
              </div>

              <div className={styles.chartSvgWrap}>
                <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4CC98A" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#4CC98A" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {[0, 1, 2, 3].map((i) => (
                    <line
                      key={i}
                      x1="0"
                      x2={chartWidth}
                      y1={(chartHeight - 26) * (i / 3) + 12}
                      y2={(chartHeight - 26) * (i / 3) + 12}
                      className={styles.chartGridLine}
                    />
                  ))}

                  <path d={areaPath} fill="url(#chartFill)" className={styles.chartArea} />
                  <path d={linePath} className={styles.chartLine} style={{ '--dash': 900 } as React.CSSProperties} />

                  {points.map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r="4" className={styles.chartDot} />
                  ))}
                </svg>
              </div>

              <div className={styles.chartAxisLabels}>
                {MOCK_WEEKLY_PERFORMANCE.map((d) => (
                  <span key={d.day} className={styles.chartAxisLabel}>
                    {d.day}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Leads + Properties */}
          <div className={styles.twoCol}>
            <div className={styles.section} style={{ gap: 16 }}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>Recent Leads</h2>
              </div>
              <div className={styles.listCard}>
                {recentLeads.length === 0 && <div className={styles.emptyRow}>No leads yet.</div>}
                {recentLeads.map((lead) => (
                  <div key={lead.id} className={styles.leadRow}>
                    <div className={styles.leadAvatar}>{getInitials(lead.name)}</div>
                    <div className={styles.leadInfo}>
                      <div className={styles.leadName}>{lead.name}</div>
                      <div className={styles.leadProperty}>{lead.property}</div>
                    </div>
                    <div className={styles.leadMeta}>
                      <span className={styles.leadTime}>{lead.time}</span>
                      <span
                        className={`${styles.leadStatus} ${
                          lead.status === 'new'
                            ? styles.statusNew
                            : lead.status === 'contacted'
                            ? styles.statusContacted
                            : styles.statusClosed
                        }`}
                      >
                        {lead.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.section} style={{ gap: 16 }}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>Recent Properties</h2>
                <Link href="/broker/my-properties" className={styles.sectionLink}>
                  View all
                </Link>
              </div>
              <div className={styles.listCard}>
                {myProperties.length === 0 && <div className={styles.emptyRow}>No properties listed yet.</div>}
                {myProperties.slice(0, 4).map((prop) => (
                  <div key={prop.id} className={styles.propRow}>
                    <div className={styles.propThumb}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="19" height="19">
                        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
                        <path d="M9 21V12h6v9" />
                      </svg>
                    </div>
                    <div className={styles.propRowInfo}>
                      <div className={styles.propRowTitle}>{prop.title}</div>
                      <div className={styles.propRowLocation}>{prop.city}</div>
                    </div>
                    <div className={styles.propRowMeta}>
                      <span className={styles.propRowViews}>{prop.views.toLocaleString()} views</span>
                      <span className={`${styles.leadStatus} ${prop.active ? styles.statusActive : styles.statusInactive}`}>
                        {prop.active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Activity + Profile summary */}
          <div className={styles.bottomGrid}>
            <div className={styles.section} style={{ gap: 16 }}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>Recent Activity</h2>
              </div>
              <div className={styles.listCard}>
                {MOCK_RECENT_ACTIVITY.length === 0 && <div className={styles.emptyRow}>No activity yet.</div>}
                {MOCK_RECENT_ACTIVITY.map((item) => (
                  <div key={item.id} className={styles.activityItem}>
                    <span className={styles.activityDot} />
                    <div className={styles.activityBody}>
                      <div className={styles.activityText}>{renderActivityText(item.text)}</div>
                      <div className={styles.activityTime}>{item.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.section} style={{ gap: 16 }}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>Broker Profile</h2>
                <Link href="/broker/profile" className={styles.sectionLink}>
                  Edit
                </Link>
              </div>
              <div className={styles.profileCard}>
                <div className={styles.profileTop}>
                  <div className={styles.profileAvatar}>{getInitials(broker.name)}</div>
                  <div className={styles.profileTopInfo}>
                    <div className={styles.profileName}>{broker.name}</div>
                    {isVerified && (
                      <span className={styles.verifiedBadge}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="10" height="10">
                          <path d="M9 12l2 2 4-4" />
                          <circle cx="12" cy="12" r="9" />
                        </svg>
                        Verified Broker
                      </span>
                    )}
                  </div>
                </div>

                <div className={styles.profileMetaGrid}>
                  <div className={styles.profileMetaItem}>
                    <span className={styles.profileMetaLabel}>Broker ID</span>
                    <span className={styles.profileMetaVal}>{brokerId}</span>
                  </div>
                  <div className={styles.profileMetaItem}>
                    <span className={styles.profileMetaLabel}>Member Since</span>
                    <span className={styles.profileMetaVal}>{formatMemberSince(broker.memberSince)}</span>
                  </div>
                  <div className={styles.profileMetaItem}>
                    <span className={styles.profileMetaLabel}>Rating</span>
                    <span className={styles.profileMetaVal}>
                      <span className={styles.ratingStars}>{renderStars(rating)}</span> {rating.toFixed(1)}
                    </span>
                  </div>
                  <div className={styles.profileMetaItem}>
                    <span className={styles.profileMetaLabel}>Listings</span>
                    <span className={styles.profileMetaVal}>{myProperties.length} total</span>
                  </div>
                </div>

                <div className={styles.completionRow}>
                  <div className={styles.completionLabelRow}>
                    <span className={styles.profileMetaLabel}>Profile Completion</span>
                    <span className={styles.profileMetaVal}>{MOCK_PROFILE_COMPLETION}%</span>
                  </div>
                  <div className={styles.completionBarTrack}>
                    <div className={styles.completionBarFill} style={{ width: `${MOCK_PROFILE_COMPLETION}%` }} />
                  </div>
                </div>

                <div className={styles.profileActions}>
                  <Link href="/broker/profile" className={styles.profileActionBtn}>
                    Edit Profile
                  </Link>
                  <Link href={`/broker/${broker.slug}/share`} target="_blank" className={styles.profileActionBtn}>
                    Share Page
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </BrokerAccessGuard>
  );
}