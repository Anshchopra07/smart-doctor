import React, { useState } from 'react';
import { UserCheck, LogOut, PlusCircle, Award, Stethoscope } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { doctorsList, approveDoctor, addDoctor, logout } = useApp();

  const [docName, setDocName] = useState('');
  const [docSpecialty, setDocSpecialty] = useState('Neurologist');
  const [docHospital, setDocHospital] = useState('');
  const [docExp, setDocExp] = useState(10);
  const [docFee, setDocFee] = useState(50);
  const [showAddForm, setShowAddForm] = useState(false);

  const pendingDoctors = doctorsList.filter(d => !d.approved);
  const activeDoctors = doctorsList.filter(d => d.approved);

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    addDoctor(
      docName.startsWith('Dr.') ? docName : `Dr. ${docName}`,
      docSpecialty,
      docHospital || 'General Medical Clinic',
      Number(docExp),
      Number(docFee)
    );
    // Reset
    setDocName('');
    setDocHospital('');
    setDocExp(10);
    setDocFee(50);
    setShowAddForm(false);
  };

  return (
    <div style={{ paddingBottom: '30px' }}>
      {/* Header */}
      <div className="dashboard-hero" style={{ background: 'linear-gradient(135deg, #0f172a, #1e293b)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <p>Admin Control Panel</p>
            <h2>System Administrator</h2>
          </div>
          <button className="btn-icon" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }} onClick={logout}>
            <LogOut size={18} />
          </button>
        </div>
        <p style={{ opacity: 0.9 }}>Practice Approvals, System Health Checks, & Staff Registrations.</p>
      </div>

      {/* Metrics Row */}
      <div style={{ padding: '0 16px', marginTop: '20px', marginBottom: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          <div className="doctor-stat-card">
            <div className="doctor-stat-value" style={{ color: 'var(--primary)' }}>{activeDoctors.length}</div>
            <div className="doctor-stat-label">Active Doctors</div>
          </div>
          <div className="doctor-stat-card">
            <div className="doctor-stat-value" style={{ color: 'var(--warning)' }}>{pendingDoctors.length}</div>
            <div className="doctor-stat-label">Pending Staff</div>
          </div>
          <div className="doctor-stat-card">
            <div className="doctor-stat-value" style={{ color: 'var(--success)' }}>Online</div>
            <div className="doctor-stat-label">Server Health</div>
          </div>
        </div>
      </div>

      {/* Doctor approvals queue */}
      <div style={{ padding: '0 16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <UserCheck size={18} className="color-primary" />
            <h3 style={{ fontSize: '16px' }}>Pending Approvals Queue</h3>
          </div>
          <button 
            style={{ border: 'none', background: 'none', color: 'var(--primary)', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
            onClick={() => setShowAddForm(!showAddForm)}
          >
            <PlusCircle size={14} /> Simulate Request
          </button>
        </div>

        {/* Request simulation form toggle */}
        {showAddForm && (
          <form className="card" style={{ padding: '16px', textAlign: 'left', marginBottom: '16px' }} onSubmit={handleCreateRequest}>
            <h4 style={{ fontSize: '14px', marginBottom: '12px' }}>Simulate Practice Request</h4>
            
            <div className="form-group">
              <label className="form-label">Doctor Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Johnathan Davis"
                value={docName}
                onChange={(e) => setDocName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Specialty</label>
              <select 
                className="form-input"
                value={docSpecialty}
                onChange={(e) => setDocSpecialty(e.target.value)}
              >
                <option value="Cardiologist">Cardiologist</option>
                <option value="Pediatrician">Pediatrician</option>
                <option value="Orthopedic">Orthopedic</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Neurologist">Neurologist</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Hospital</label>
              <input
                type="text"
                className="form-input"
                placeholder="St. Jude General Hospital"
                value={docHospital}
                onChange={(e) => setDocHospital(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Exp (Years)</label>
                <input
                  type="number"
                  className="form-input"
                  min={1}
                  value={docExp}
                  onChange={(e) => setDocExp(Number(e.target.value))}
                  required
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Fee (₹)</label>
                <input
                  type="number"
                  className="form-input"
                  min={1}
                  value={docFee}
                  onChange={(e) => setDocFee(Number(e.target.value))}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <button type="button" className="btn btn-secondary" style={{ padding: '8px' }} onClick={() => setShowAddForm(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" style={{ padding: '8px' }}>
                Submit Request
              </button>
            </div>
          </form>
        )}

        {/* Doctor Queue Cards */}
        {pendingDoctors.length === 0 ? (
          <div className="card" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No practitioner requests in approval queue.
          </div>
        ) : (
          pendingDoctors.map(doc => (
            <div key={doc.id} className="card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
                <div className="doc-avatar" style={{ background: 'linear-gradient(135deg, #64748b, #475569)', width: '44px', height: '44px', fontSize: '16px' }}>
                  {doc.initials}
                </div>
                <div>
                  <h4 style={{ fontSize: '14.5px' }}>{doc.name}</h4>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{doc.specialty} • {doc.hospital}</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '12px', fontSize: '11.5px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                  <Award size={12} /> {doc.experience} Years Exp
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                  <Stethoscope size={12} /> Charge: ₹{doc.fee}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  className="btn btn-secondary"
                  style={{ flex: 1, padding: '8px', fontSize: '12px', borderRadius: '8px' }}
                  onClick={() => alert('Practitioner credentials rejected.')}
                >
                  Reject
                </button>
                <button
                  className="btn btn-primary"
                  style={{ flex: 1, padding: '8px', fontSize: '12px', borderRadius: '8px' }}
                  onClick={() => approveDoctor(doc.id)}
                >
                  Approve & Activate
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Audit System Log Logs */}
      <div style={{ padding: '0 16px' }}>
        <h3 style={{ fontSize: '16px', marginBottom: '12px', textAlign: 'left' }}>System Audit Logs</h3>
        <div className="card" style={{ padding: '12px', textAlign: 'left', maxHeight: '180px', overflowY: 'auto' }}>
          <div style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            [10:53:06] - Admin logged in.<br />
            [10:24:12] - Doctor search specialties synchronized.<br />
            [09:12:00] - Server database backup complete.<br />
            [08:00:00] - Doctor check-in routine verification active.<br />
          </div>
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;
