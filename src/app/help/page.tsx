'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Accordion } from '@/components/global/Accordion';
import { useToast } from '@/components/global/Toast';
import styles from './help.module.css';

export default function HelpCenterPage() {
  const { success } = useToast();

  const [supportName, setSupportName] = useState('');
  const [supportEmail, setSupportEmail] = useState('');
  const [supportMsg, setSupportMsg] = useState('');
  const [supportSub, setSupportSub] = useState('');

  const [bugPage, setBugPage] = useState('');
  const [bugDesc, setBugDesc] = useState('');
  const [bugSeverity, setBugSeverity] = useState('low');

  const faqs = [
    {
      id: 'faq-1',
      title: 'How do I schedule a physical site visit?',
      content: 'Navigate to any property detail page and click the "Schedule Visit" button in the right sidebar. Select your preferred date, time slot, and meeting mode (in-person vs. virtual walkthrough) and submit. The broker will receive your request instantly and confirm or reschedule.'
    },
    {
      id: 'faq-2',
      title: 'Is there a fee for matching with a broker advisor?',
      content: 'No, AAVAS is completely free for buyers. There are no registration fees, platform listing fees, or advisory matching charges. Broker commissions and fees are settled separately according to standard market practices.'
    },
    {
      id: 'faq-3',
      title: 'How do I know if a property listing is verified?',
      content: 'Every verified listing displays a green "Verified" badge. This indicates that the compliance team has verified the broker\'s active RERA registration number and matched it against corporate registries.'
    },
    {
      id: 'faq-4',
      title: 'Can I compare multiple properties side-by-side?',
      content: 'Yes! Save your preferred properties by clicking the heart button. Then, go to your Saved Properties dashboard page, select the comparison checkbox on up to 3 listings, and click "Compare Selected". This outputs a detailed specs breakdown table.'
    }
  ];

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    success('Support Ticket Created', `Thank you ${supportName}. Your ticket has been logged (ID: #${Math.floor(Math.random() * 89999 + 10000)}).`);
    setSupportName('');
    setSupportEmail('');
    setSupportMsg('');
    setSupportSub('');
  };

  const handleBugSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    success('Bug Report Logged', 'Our QA team has logged this issue. Thank you for making AAVAS better.');
    setBugPage('');
    setBugDesc('');
  };

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className="container">
          <p className="text-eyebrow" style={{ marginBottom: 12, display: 'block' }}>Support Desk</p>
          <h1 className={`text-display-lg ${styles.heroTitle}`}>How can we <span className="text-gradient">help</span> you?</h1>
          <p className={styles.heroDesc}>Find answers to popular questions or open a ticket with our support engineering team.</p>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>
          {/* Left Column: FAQs Accordion */}
          <div className={styles.mainCol}>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
              <Accordion items={faqs} />
            </section>

            {/* Bug Report Card */}
            <section className={styles.section} style={{ marginTop: 24 }}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>Report a Technical Issue</h3>
                <form className={styles.form} onSubmit={handleBugSubmit}>
                  <div className={styles.formRow}>
                    <div className={styles.field}>
                      <label className={styles.label}>Affected URL / Page Location *</label>
                      <input
                        className="input"
                        type="text"
                        placeholder="e.g. /properties/prop-1"
                        value={bugPage}
                        onChange={(e) => setBugPage(e.target.value)}
                        required
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>Severity Level</label>
                      <select className="input" value={bugSeverity} onChange={(e) => setBugSeverity(e.target.value)}>
                        <option value="low">Low (Aesthetic tweak)</option>
                        <option value="medium">Medium (Layout broke)</option>
                        <option value="high">High (Cannot schedule visit)</option>
                      </select>
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Description of Bug *</label>
                    <textarea
                      className="input"
                      rows={3}
                      placeholder="What went wrong? List any error messages."
                      value={bugDesc}
                      onChange={(e) => setBugDesc(e.target.value)}
                      required
                    />
                  </div>
                  <button className="btn btn-ghost btn-sm" type="submit" style={{ alignSelf: 'flex-start' }}>
                    Log Issue
                  </button>
                </form>
              </div>
            </section>
          </div>

          {/* Right Column: Contact Support Form */}
          <aside className={styles.sideCol}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Submit a Ticket</h3>
              <form className={styles.form} onSubmit={handleSupportSubmit}>
                <div className={styles.field}>
                  <label className={styles.label}>Your Name *</label>
                  <input
                    className="input"
                    type="text"
                    value={supportName}
                    onChange={(e) => setSupportName(e.target.value)}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Email Address *</label>
                  <input
                    className="input"
                    type="email"
                    value={supportEmail}
                    onChange={(e) => setSupportEmail(e.target.value)}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Subject *</label>
                  <input
                    className="input"
                    type="text"
                    placeholder="e.g. Booking assistance"
                    value={supportSub}
                    onChange={(e) => setSupportSub(e.target.value)}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Detailed Description *</label>
                  <textarea
                    className="input"
                    rows={4}
                    placeholder="Explain your inquiry in detail..."
                    value={supportMsg}
                    onChange={(e) => setSupportMsg(e.target.value)}
                    required
                  />
                </div>
                <button className="btn btn-primary btn-sm" type="submit" style={{ width: '100%' }}>
                  Create Support Ticket
                </button>
              </form>
            </div>

            {/* Legal Links quick access */}
            <div className={styles.legalBox}>
              <h4 className={styles.legalTitle}>Legal Registry</h4>
              <div className={styles.legalLinks}>
                <Link href="/help/privacy" className={styles.legalLink}>Privacy Policy</Link>
                <Link href="/help/terms" className={styles.legalLink}>Terms & Conditions</Link>
                <Link href="/help/cookies" className={styles.legalLink}>Cookie Policy</Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
