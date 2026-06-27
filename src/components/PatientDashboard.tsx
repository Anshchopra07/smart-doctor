import React, { useState } from 'react';
import { Calendar, Pill, Bot, Activity, Heart, Thermometer, ChevronRight, X, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NotificationBell } from './NotificationBell';

export const PatientDashboard: React.FC = () => {
  const { user, appointments, cancelAppointment, setScreen } = useApp();
  const [selectedVital, setSelectedVital] = useState<{ name: string; val: string; unit: string; desc: string } | null>(null);

  const activeAppointments = appointments.filter(a => a.status === 'Upcoming');

  const vitals = [
    { name: 'Heart Rate', val: '72', unit: 'bpm', icon: <Heart size={18} color="#ef4444" />, bg: '#fef2f2', desc: 'Your heart rate is normal and stable. (Target range: 60-100 bpm resting)' },
    { name: 'Blood Pressure', val: '120/80', unit: 'mmHg', icon: <Activity size={18} color="#1b52e0" />, bg: '#edf2ff', desc: 'Optimal blood pressure. Your systolic and diastolic readings indicate excellent cardiovascular health.' },
    { name: 'Temperature', val: '98.6', unit: '°F', icon: <Thermometer size={18} color="#f59e0b" />, bg: '#fffbeb', desc: 'Perfect body temperature. No signs of infection or fever. (Normal range: 97.8°F - 99°F)' },
  ];

  return (
    <div style={{ paddingBottom: '20px' }}>
      {/* Curved Hero Header */}
      <div className="dashboard-hero">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <p>Welcome back</p>
            <h2>Hello, {user?.name || 'Sarah J.'}</h2>
          </div>
          <NotificationBell />
        </div>
        <p style={{ opacity: 0.9 }}>How are you feeling today? Tap any vital sign below to view medical details.</p>
      </div>

      {/* Vitals Grid overlay */}
      <div className="vitals-grid">
        {vitals.map(v => (
          <div key={v.name} className="vital-card" onClick={() => setSelectedVital({ name: v.name, val: v.val, unit: v.unit, desc: v.desc })}>
            <div className="vital-icon-container" style={{ backgroundColor: v.bg }}>
              {v.icon}
            </div>
            <div className="vital-value">{v.val}</div>
            <div className="vital-unit">{v.unit}</div>
            <div className="vital-name">{v.name}</div>
          </div>
        ))}
      </div>

      {/* Quick Action Navigation Grid */}
      <div style={{ padding: '0 16px', marginBottom: '24px' }}>
        <h3 style={{ fontSize: '16px', marginBottom: '12px', textAlign: 'left' }}>Quick Actions</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          <div className="action-card" onClick={() => setScreen('doctors')}>
            <div className="action-icon" style={{ backgroundColor: 'rgba(27, 82, 224, 0.1)', color: 'var(--primary)' }}>
              <Calendar size={20} />
            </div>
            <div className="action-label">Book<br />Appointment</div>
          </div>
          
          <div className="action-card" onClick={() => setScreen('pharmacy')}>
            <div className="action-icon" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
              <Pill size={20} />
            </div>
            <div className="action-label">Order<br />Medicine</div>
          </div>

          <div className="action-card" onClick={() => setScreen('chat')}>
            <div className="action-icon" style={{ backgroundColor: 'rgba(147, 51, 234, 0.1)', color: '#9333ea' }}>
              <Bot size={20} />
            </div>
            <div className="action-label">AI Health<br />Assistant</div>
          </div>
        </div>
      </div>

      {/* Upcoming Appointments list */}
      <div style={{ padding: '0 16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '16px' }}>Upcoming Appointments</h3>
          <span style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '600', cursor: 'pointer' }} onClick={() => setScreen('doctors')}>
            Add New
          </span>
        </div>

        {activeAppointments.length === 0 ? (
          <div className="card" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No upcoming appointments. Need medical advice? Book a slot with a doctor.
          </div>
        ) : (
          activeAppointments.map(app => (
            <div key={app.id} className="card" style={{ padding: '16px', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={{ textAlign: 'left' }}>
                  <h4 style={{ fontSize: '15px', color: 'var(--text-primary)' }}>{app.doctorName}</h4>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{app.specialty} • {app.hospital}</p>
                </div>
                <span className="badge badge-primary" style={{ gap: '4px' }}>
                  <Clock size={11} /> {app.date} @ {app.time}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  className="btn btn-outline" 
                  style={{ flex: 1, padding: '8px 12px', borderRadius: '8px', fontSize: '12px' }}
                  onClick={() => cancelAppointment(app.id)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary" 
                  style={{ flex: 1, padding: '8px 12px', borderRadius: '8px', fontSize: '12px' }}
                  onClick={() => alert(`Reschedule modal: Please cancel and book again for security.`)}
                >
                  Reschedule
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Recent Activity list */}
      <div style={{ padding: '0 16px' }}>
        <h3 style={{ fontSize: '16px', marginBottom: '12px', textAlign: 'left' }}>Recent Activity</h3>
        
        <div className="card" style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} onClick={() => setScreen('records')}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', textAlign: 'left' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'var(--success-light)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center' }}>
              <Activity size={18} />
            </div>
            <div>
              <h4 style={{ fontSize: '13.5px' }}>Prescription verified successfully</h4>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Verified today • Ready for pharmacy order</p>
            </div>
          </div>
          <ChevronRight size={16} color="var(--text-muted)" />
        </div>

        <div className="card" style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} onClick={() => setScreen('chat')}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', textAlign: 'left' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(147, 51, 234, 0.1)', color: '#9333ea', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center' }}>
              <Bot size={18} />
            </div>
            <div>
              <h4 style={{ fontSize: '13.5px' }}>AI symptom checker consultation</h4>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Yesterday • Chat saved in history</p>
            </div>
          </div>
          <ChevronRight size={16} color="var(--text-muted)" />
        </div>
      </div>

      {/* Vital Details Modal */}
      {selectedVital && (
        <div className="modal-overlay" onClick={() => setSelectedVital(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px' }}>Vital Details: {selectedVital.name}</h3>
              <button className="btn-icon" onClick={() => setSelectedVital(null)}>
                <X size={18} />
              </button>
            </div>
            
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: '48px', fontWeight: '800', fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>
                {selectedVital.val} <span style={{ fontSize: '18px', fontWeight: '500', color: 'var(--text-secondary)' }}>{selectedVital.unit}</span>
              </div>
              <p style={{ marginTop: '12px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                {selectedVital.desc}
              </p>
            </div>

            <button className="btn btn-primary" onClick={() => setSelectedVital(null)}>
              Dismiss Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
