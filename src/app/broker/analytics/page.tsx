'use client';
import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { BrokerSidebar } from '@/components/broker/BrokerSidebar';
import { BrokerAccessGuard } from '@/components/broker/BrokerAccessGuard';
import { formatPrice } from '@/lib/mockData';
import styles from './analytics.module.css';

// Graph helper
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

export default function BrokerAnalyticsPage() {
  const currentBroker = useAppStore((state) => state.currentBroker);
  const properties = useAppStore((state) => state.properties);

  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('7d');

  if (!currentBroker) return null;

  // Filter listings for this broker
  const brokerProperties = properties.filter((p) => p.brokerId === currentBroker.id);

  // Mock performance data over time
  const viewsData = {
    '7d': [120, 150, 134, 180, 210, 240, 290],
    '30d': [300, 350, 420, 390, 460, 520, 480, 550, 610, 680, 720, 810],
    '90d': [1200, 1400, 1650, 1800, 2100, 2340]
  };

  const leadsData = {
    '7d': [4, 6, 3, 7, 8, 10, 12],
    '30d': [12, 14, 18, 15, 21, 25, 20, 27, 31, 35, 38, 42],
    '90d': [54, 68, 75, 88, 96, 112]
  };

  const labels = {
    '7d': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    '30d': ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'],
    '90d': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
  };

  const chartWidth = 720;
  const chartHeight = 260;

  const currentViews = viewsData[timeRange];
  const currentLeads = leadsData[timeRange];
  const currentLabels = labels[timeRange];

  const viewsChart = buildChartPaths(currentViews, chartWidth, chartHeight);
  const leadsChart = buildChartPaths(currentLeads, chartWidth, chartHeight);

  return (
    <BrokerAccessGuard state="verified">
      <div className={styles.shell}>
        <BrokerSidebar broker={currentBroker} />

        <main className={styles.main}>
          {/* Header */}
          <div className={styles.topBar}>
            <div>
              <h1 className={styles.pageTitle}>Analytics</h1>
              <p className={styles.pageSubtitle}>Review views, leads, and conversion metrics across your properties.</p>
            </div>
            
            <div className={styles.timeToggleGroup}>
              {(['7d', '30d', '90d'] as const).map((r) => (
                <button
                  key={r}
                  className={`${styles.timeBtn} ${timeRange === r ? styles.timeBtnActive : ''}`}
                  onClick={() => setTimeRange(r)}
                >
                  {r === '7d' ? '7 Days' : r === '30d' ? '30 Days' : '90 Days'}
                </button>
              ))}
            </div>
          </div>

          {/* Detailed Chart Card */}
          <div className={styles.card}>
            <div className={styles.chartHeader}>
              <div>
                <h3 className={styles.chartTitle}>Listing Views Trend</h3>
                <p className={styles.chartSubtitle}>Views performance plotted chronologically</p>
              </div>
            </div>

            <div className={styles.chartStage}>
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
                <defs>
                  <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4CC98A" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#4CC98A" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[0, 1, 2, 3].map((i) => (
                  <line
                    key={i}
                    x1="0"
                    x2={chartWidth}
                    y1={(chartHeight - 38) * (i / 3) + 12}
                    y2={(chartHeight - 38) * (i / 3) + 12}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1"
                  />
                ))}

                <path d={viewsChart.areaPath} fill="url(#viewsGrad)" />
                <path d={viewsChart.linePath} fill="none" stroke="var(--signature-green)" strokeWidth="2" />

                {viewsChart.points.map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="4" fill="var(--signature-green)" stroke="var(--void-black)" strokeWidth="1.5" />
                ))}
              </svg>
            </div>

            <div className={styles.axisLabels}>
              {currentLabels.map((lbl, idx) => (
                <span key={idx} className={styles.axisLabel}>{lbl}</span>
              ))}
            </div>
          </div>

          {/* List Performance comparison grid */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Listings Performance Index</h3>
            
            <div className={styles.tableCard}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Listing Name</th>
                    <th>Price</th>
                    <th>City</th>
                    <th>Total Views</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {brokerProperties.length === 0 ? (
                    <tr>
                      <td colSpan={5} className={styles.emptyCell}>No properties listed yet.</td>
                    </tr>
                  ) : (
                    brokerProperties.map((p) => (
                      <tr key={p.id}>
                        <td className={styles.propNameCell}>{p.title}</td>
                        <td>{formatPrice(p.price, p.listingType)}</td>
                        <td>{p.city}</td>
                        <td style={{ fontFamily: 'var(--font-mono)' }}>{p.views.toLocaleString()}</td>
                        <td>
                          <span className={`${styles.statusBadge} ${p.active ? styles.active : styles.inactive}`}>
                            {p.active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </BrokerAccessGuard>
  );
}
