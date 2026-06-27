import React, { useState } from 'react';
import { ArrowLeft, Clock, CalendarCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Booking: React.FC = () => {
  const { selectedDoctor, setScreen, addAppointment } = useApp();
  
  const [selectedDate, setSelectedDate] = useState('Mon 15');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  if (!selectedDoctor) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h3>No doctor selected.</h3>
        <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => setScreen('doctors')}>
          Back to Search
        </button>
      </div>
    );
  }

  const dates = [
    { day: 'Mon', num: '15' },
    { day: 'Tue', num: '16' },
    { day: 'Wed', num: '17' },
    { day: 'Thu', num: '18' },
    { day: 'Fri', num: '19' },
    { day: 'Sat', num: '20' },
    { day: 'Sun', num: '21' }
  ];

  const timeSlots = {
    Morning: ['09:00 AM', '10:00 AM', '11:30 AM'],
    Afternoon: ['01:30 PM', '02:00 PM', '03:30 PM', '04:30 PM'],
    Evening: ['06:00 PM', '07:30 PM', '08:00 PM']
  };

  const handleConfirmBooking = () => {
    setShowSuccessModal(true);
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    addAppointment(`${selectedDate} March`, selectedTime);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100%', paddingBottom: '90px' }}>
      {/* Header */}
      <div className="app-header">
        <button className="btn-icon" onClick={() => setScreen('doctors')}>
          <ArrowLeft size={20} />
        </button>
        <h2 className="header-title">Book Appointment</h2>
        <div style={{ width: '40px' }} /> {/* Spacer */}
      </div>

      <div style={{ padding: '20px' }}>
        {/* Selected Doctor Summary Card */}
        <div className="booking-doctor-profile">
          <div className="doc-avatar" style={{ background: selectedDoctor.avatarColor }}>
            {selectedDoctor.initials}
          </div>
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ fontSize: '16px', color: 'var(--primary)', marginBottom: '2px' }}>{selectedDoctor.name}</h3>
            <p style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>{selectedDoctor.specialty}</p>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{selectedDoctor.hospital}</p>
          </div>
        </div>

        {/* Date Selector */}
        <div style={{ textAlign: 'left', marginBottom: '8px' }}>
          <h3 style={{ fontSize: '15px', color: 'var(--text-primary)' }}>Select Date</h3>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>March 2026</p>
        </div>
        <div className="date-selector-row">
          {dates.map(d => {
            const dateStr = `${d.day} ${d.num}`;
            const isActive = selectedDate === dateStr;
            return (
              <div
                key={dateStr}
                className={`date-slot ${isActive ? 'active' : ''}`}
                onClick={() => setSelectedDate(dateStr)}
              >
                <span className="date-slot-day">{d.day}</span>
                <span className="date-slot-num">{d.num}</span>
              </div>
            );
          })}
        </div>

        {/* Time Selector */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
            <Clock size={16} className="color-primary" />
            <h3 style={{ fontSize: '15px' }}>Select Time</h3>
          </div>

          {(Object.keys(timeSlots) as Array<keyof typeof timeSlots>).map(section => (
            <div key={section} style={{ marginBottom: '16px' }}>
              <div className="time-section-title">{section}</div>
              <div className="time-slots-grid">
                {timeSlots[section].map(time => {
                  const isActive = selectedTime === time;
                  return (
                    <div
                      key={time}
                      className={`time-slot ${isActive ? 'active' : ''}`}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Booking Bottom Footer */}
      <div className="booking-footer">
        <div className="price-indicator">
          <div className="price-label">Consultation Fee</div>
          <div className="price-amount">₹{selectedDoctor.fee}</div>
        </div>
        <button
          className="btn btn-primary"
          style={{ width: 'auto', padding: '12px 30px' }}
          onClick={handleConfirmBooking}
        >
          Confirm Booking
        </button>
      </div>

      {/* Success Modal Drawer */}
      {showSuccessModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ borderRadius: '30px 30px 0 0', textAlign: 'center', padding: '30px 24px' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--success-light)',
                color: 'var(--success)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px auto'
              }}
            >
              <CalendarCheck size={32} />
            </div>

            <h2 style={{ fontSize: '22px', marginBottom: '8px', color: 'var(--text-primary)' }}>Appointment Confirmed!</h2>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px', padding: '0 10px' }}>
              Your appointment with <strong>{selectedDoctor.name}</strong> is successfully scheduled.
            </p>

            <div
              style={{
                backgroundColor: '#f8fafc',
                borderRadius: '16px',
                padding: '16px',
                marginBottom: '28px',
                textAlign: 'left',
                border: '1px solid var(--border)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Specialty:</span>
                <strong style={{ color: 'var(--text-primary)' }}>{selectedDoctor.specialty}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Date:</span>
                <strong style={{ color: 'var(--text-primary)' }}>{selectedDate} March, 2026</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Time slot:</span>
                <strong style={{ color: 'var(--text-primary)' }}>{selectedTime}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', paddingTop: '8px', borderTop: '1px dashed var(--border)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Fee paid:</span>
                <strong style={{ color: 'var(--primary)' }}>₹{selectedDoctor.fee}</strong>
              </div>
            </div>

            <button className="btn btn-primary" onClick={handleModalClose}>
              Back to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default Booking;
