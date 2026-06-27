import React from 'react';
import { Clock, BellRing, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const DoctorDashboard: React.FC = () => {
  const { user, appointments, records, cancelAppointment, logout } = useApp();

  const doctorAppointments = appointments.filter(
    app => app.doctorName === 'Dr. Emily Chen' && app.status === 'Upcoming'
  );

  const pendingRecords = records.filter(rec => rec.status === 'Pending');

  const stats = [
    { label: 'Today Slots', val: doctorAppointments.length, color: 'var(--primary)' },
    { label: 'Pending RXs', val: pendingRecords.length || 1, color: 'var(--warning)' },
    { label: 'Avg Rating', val: '4.9 ⭐', color: '#eab308' }
  ];

  return (
    <div style={{ paddingBottom: '30px' }}>
      {/* Header */}
      <div className="dashboard-hero" style={{ background: 'linear-gradient(135deg, #1e3c72, #2a5298)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <p>Welcome Doctor</p>
            <h2>{user?.name || 'Dr. Emily Chen'}</h2>
          </div>
          <button className="btn-icon" style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: 'white' }} onClick={logout}>
            <LogOut size={18} />
          </button>
        </div>
        <p style={{ opacity: 0.9 }}>Cardiologist at City Hospital, Downtown. 3 patients scheduled today.</p>
      </div>

      {/* Doctor Stats Grid */}
      <div style={{ padding: '0 16px', marginTop: '20px', marginBottom: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          {stats.map(s => (
            <div key={s.label} className="doctor-stat-card">
              <div className="doctor-stat-value" style={{ color: s.color }}>{s.val}</div>
              <div className="doctor-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Patient Alerts section */}
      <div style={{ padding: '0 16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <BellRing size={18} className="color-primary" />
          <h3 style={{ fontSize: '16px' }}>Urgent Patient Alerts</h3>
        </div>

        <div className="card" style={{ borderLeft: '4px solid var(--danger)', padding: '14px 16px', textAlign: 'left' }}>
          <h4 style={{ fontSize: '13.5px', color: 'var(--danger)', marginBottom: '4px', fontWeight: '700' }}>Vitals Warning: Abnormal BP</h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            Patient <strong>John Doe</strong> reported BP: 145/95 mmHg. Recommended prescription adjustment.
          </p>
        </div>

        <div className="card" style={{ borderLeft: '4px solid var(--warning)', padding: '14px 16px', textAlign: 'left' }}>
          <h4 style={{ fontSize: '13.5px', color: 'var(--warning)', marginBottom: '4px', fontWeight: '700' }}>Lab Report Uploaded</h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            Patient <strong>Sarah Johnson</strong> uploaded blood panel. OCR flagged low Vitamin D levels (22 ng/mL).
          </p>
        </div>
      </div>

      {/* Schedule timeline list */}
      <div style={{ padding: '0 16px' }}>
        <h3 style={{ fontSize: '16px', marginBottom: '12px', textAlign: 'left' }}>Today's Scheduled Patients</h3>

        {doctorAppointments.length === 0 ? (
          <div className="card" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No appointments scheduled for the remainder of today.
          </div>
        ) : (
          doctorAppointments.map(app => (
            <div key={app.id} className="doctor-schedule-item">
              <div className="doctor-schedule-time">
                <Clock size={12} style={{ marginRight: '4px', display: 'inline' }} />
                {app.time}
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '14px', marginBottom: '2px' }}>Sarah Johnson</h4>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Reason: Cardiology consultation</p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                  <button
                    className="btn btn-secondary"
                    style={{ padding: '4px 10px', fontSize: '11px', width: 'auto', borderRadius: '6px' }}
                    onClick={() => cancelAppointment(app.id)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary"
                    style={{ padding: '4px 10px', fontSize: '11px', width: 'auto', borderRadius: '6px' }}
                    onClick={() => alert('Consultation record has been saved. Prescription matching is now active.')}
                  >
                    Complete Checkup
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default DoctorDashboard;
