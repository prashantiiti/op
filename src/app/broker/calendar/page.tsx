'use client';
import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { BrokerSidebar } from '@/components/broker/BrokerSidebar';
import { BrokerAccessGuard } from '@/components/broker/BrokerAccessGuard';
import { useToast } from '@/components/global/Toast';
import styles from './calendar.module.css';

export default function BrokerCalendarPage() {
  const currentBroker = useAppStore((state) => state.currentBroker);
  const visits = useAppStore((state) => state.visits);
  const updateVisitStatus = useAppStore((state) => state.updateVisitStatus);
  const { success } = useToast();

  const [selectedDate, setSelectedDate] = useState<string>('2026-07-22');
  const [workDays, setWorkDays] = useState({
    monday: true, tuesday: true, wednesday: true, thursday: true, friday: true, saturday: false, sunday: false
  });
  const [workStart, setWorkStart] = useState('09:00');
  const [workEnd, setWorkEnd] = useState('18:00');

  if (!currentBroker) return null;

  // Filter visits for current broker
  const brokerVisits = visits.filter((v) => v.brokerId === currentBroker.id && (v.status === 'confirmed' || v.status === 'pending'));

  // Custom calendar generation for July 2026
  // July 2026 starts on Wednesday, has 31 days
  const daysInMonth = 31;
  const startDayOffset = 3; // Wednesday (Sunday=0, Mon=1, Tue=2, Wed=3)
  
  const calendarCells = [];
  // Padding cells
  for (let i = 0; i < startDayOffset; i++) {
    calendarCells.push(null);
  }
  // Days cells
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push(d);
  }

  const handleDateClick = (day: number) => {
    const paddedDay = String(day).padStart(2, '0');
    setSelectedDate(`2026-07-${paddedDay}`);
  };

  const getAppointmentsForDate = (dateStr: string) => {
    return brokerVisits.filter((v) => v.date === dateStr);
  };

  const selectedAppointments = getAppointmentsForDate(selectedDate);

  const saveAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    success('Schedule Updated', 'Your weekly work hours and availability settings have been saved.');
  };

  return (
    <BrokerAccessGuard state="verified">
      <div className={styles.shell}>
        <BrokerSidebar broker={currentBroker} />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <div>
              <h1 className={styles.pageTitle}>Visits Calendar</h1>
              <p className={styles.pageSubtitle}>Track client site visits and update your professional availability.</p>
            </div>
          </div>

          <div className={styles.layout}>
            {/* Left side: Calendar Grid */}
            <div className={styles.calendarCol}>
              <div className={styles.card}>
                <div className={styles.calendarHeader}>
                  <h3 className={styles.monthTitle}>July 2026</h3>
                </div>
                
                <div className={styles.weekDaysGrid}>
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                    <div key={d} className={styles.weekDayLabel}>{d}</div>
                  ))}
                </div>

                <div className={styles.daysGrid}>
                  {calendarCells.map((day, idx) => {
                    if (day === null) {
                      return <div key={`empty-${idx}`} className={styles.dayCellEmpty} />;
                    }

                    const paddedDay = String(day).padStart(2, '0');
                    const cellDate = `2026-07-${paddedDay}`;
                    const hasAppts = getAppointmentsForDate(cellDate).length > 0;
                    const isSelected = cellDate === selectedDate;

                    return (
                      <button
                        key={`day-${day}`}
                        className={`${styles.dayCell} ${isSelected ? styles.dayCellSelected : ''} ${hasAppts ? styles.dayCellHasAppt : ''}`}
                        onClick={() => handleDateClick(day)}
                      >
                        <span className={styles.dayNumber}>{day}</span>
                        {hasAppts && <span className={styles.apptIndicatorDot} />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Availability editor card */}
              <div className={styles.card} style={{ marginTop: 24 }}>
                <h3 className={styles.cardTitle}>Availability Settings</h3>
                <form onSubmit={saveAvailability} className={styles.availForm}>
                  <div className={styles.field}>
                    <label className={styles.label}>Active Work Days</label>
                    <div className={styles.daysCheckRow}>
                      {Object.keys(workDays).map((day) => {
                        const active = workDays[day as keyof typeof workDays];
                        return (
                          <button
                            key={day}
                            type="button"
                            className={`${styles.dayCheckbox} ${active ? styles.dayCheckboxActive : ''}`}
                            onClick={() => setWorkDays((prev) => ({ ...prev, [day]: !active }))}
                          >
                            {day[0].toUpperCase()}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.field}>
                      <label className={styles.label}>Work Hours Start</label>
                      <input
                        className="input"
                        type="time"
                        value={workStart}
                        onChange={(e) => setWorkStart(e.target.value)}
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>Work Hours End</label>
                      <input
                        className="input"
                        type="time"
                        value={workEnd}
                        onChange={(e) => setWorkEnd(e.target.value)}
                      />
                    </div>
                  </div>

                  <button className="btn btn-ghost btn-sm" type="submit" style={{ alignSelf: 'flex-start' }}>
                    Save Schedule
                  </button>
                </form>
              </div>
            </div>

            {/* Right side: Selected day details */}
            <div className={styles.detailsCol}>
              <div className={styles.card}>
                <div className={styles.detailsHeader}>
                  <h3 className={styles.detailsTitle}>
                    Schedule for {new Date(selectedDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </h3>
                  <span className={styles.detailsCount}>
                    {selectedAppointments.length} appointment{selectedAppointments.length === 1 ? '' : 's'}
                  </span>
                </div>

                <div className={styles.appointmentsList}>
                  {selectedAppointments.length === 0 ? (
                    <div className={styles.emptyDetails}>
                      <span>No appointments scheduled for this date.</span>
                    </div>
                  ) : (
                    selectedAppointments.map((appt) => (
                      <div key={appt.id} className={styles.apptCard}>
                        <div className={styles.apptTime}>{appt.time} hrs</div>
                        <div className={styles.apptBody}>
                          <h4 className={styles.apptClient}>{appt.clientName}</h4>
                          <span className={styles.apptPhone}>{appt.clientPhone}</span>
                          <div className={styles.apptProp}>{appt.propertyName}</div>
                          <span className={styles.apptMode}>{appt.mode}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </BrokerAccessGuard>
  );
}
