import React, { useState } from 'react';
import { FileText, Upload, Plus, CheckCircle2, AlertCircle, Eye, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { MedicalRecord } from '../context/AppContext';

export const Records: React.FC = () => {
  const { records, addRecord, setScreen } = useApp();
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [title, setTitle] = useState('');
  const [docName, setDocName] = useState('');
  const [fileName, setFileName] = useState('');

  const handleUploadSimulate = (type: 'blood' | 'covid') => {
    if (type === 'blood') {
      addRecord('Complete Blood Count Panel', 'Dr. Sarah Johnson', 'cbc_blood_report.pdf');
    } else {
      addRecord('Covid-19 Antigen Rapid Test', 'Automated Clinic Checker', 'covid_antigen_result.jpg');
    }
    setShowUploadModal(false);
  };

  const handleCustomUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addRecord(title || 'Prescription Document', docName || 'General Practitioner', fileName || 'medical_record.pdf');
    setShowUploadModal(false);
    setTitle('');
    setDocName('');
    setFileName('');
  };

  return (
    <div style={{ paddingBottom: '30px' }}>
      {/* Header */}
      <div className="app-header">
        <h2 className="header-title">Medical Records</h2>
        <button className="btn-icon" onClick={() => setShowUploadModal(true)}>
          <Plus size={20} className="color-primary" />
        </button>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Upload Zone */}
        <div className="upload-zone" onClick={() => setShowUploadModal(true)}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px auto'
            }}
          >
            <Upload size={22} />
          </div>
          <h3 style={{ fontSize: '15px', marginBottom: '4px' }}>Upload Prescription or Report</h3>
          <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Supports PDF, JPG, PNG up to 10MB</p>
        </div>

        {/* Section Title */}
        <h3 style={{ fontSize: '16px', marginBottom: '14px', textAlign: 'left' }}>Your Health Records</h3>

        {/* Records List */}
        <div>
          {records.length === 0 ? (
            <div className="card" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No records found. Upload a prescription to start ordering medicines.
            </div>
          ) : (
            records.map(rec => (
              <div key={rec.id} className="record-item" onClick={() => setSelectedRecord(rec)}>
                <div className="record-icon">
                  <FileText size={20} color="var(--primary)" />
                </div>
                <div className="record-details">
                  <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '2px' }}>{rec.title}</h4>
                  <p style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                    Doctor: {rec.doctorName} • {rec.date}
                  </p>
                  {rec.fileName && (
                    <p style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'monospace', marginTop: '2px' }}>
                      {rec.fileName}
                    </p>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                  <span className={`badge ${rec.status === 'Verified' ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: '10px' }}>
                    {rec.status === 'Verified' ? 'Verified' : 'Analyzing'}
                  </span>
                  <button
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '2px',
                      fontSize: '11px',
                      cursor: 'pointer'
                    }}
                  >
                    <Eye size={12} /> View
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Record Analysis Detail Drawer */}
      {selectedRecord && (
        <div className="modal-overlay" onClick={() => setSelectedRecord(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ borderRadius: '28px 28px 0 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '18px' }}>Record Details</h3>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Uploaded on {selectedRecord.date}</p>
              </div>
              <button className="btn-icon" onClick={() => setSelectedRecord(null)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ textAlign: 'left', marginBottom: '20px' }}>
              <h4 style={{ fontSize: '15px', color: 'var(--text-primary)', marginBottom: '4px' }}>{selectedRecord.title}</h4>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Attending Doctor: <strong>{selectedRecord.doctorName}</strong></p>

              {/* Status banner */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  margin: '14px 0',
                  fontSize: '12.5px',
                  backgroundColor: selectedRecord.status === 'Verified' ? 'var(--success-light)' : 'var(--warning-light)',
                  color: selectedRecord.status === 'Verified' ? 'var(--success-text)' : 'var(--warning)',
                  border: `1px solid ${selectedRecord.status === 'Verified' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)'}`
                }}
              >
                {selectedRecord.status === 'Verified' ? (
                  <>
                    <CheckCircle2 size={16} />
                    <span>Report verification complete. AI analysis and OCR data extraction active.</span>
                  </>
                ) : (
                  <>
                    <AlertCircle size={16} />
                    <span>Report upload received. Queued for automated OCR diagnostic extraction.</span>
                  </>
                )}
              </div>

              {/* OCR Information */}
              <div style={{ marginTop: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px', fontSize: '13px', fontWeight: '700', color: 'var(--text-secondary)' }}>
                  <Sparkles size={14} className="color-primary" />
                  <span>AI Extracted Findings (Smart OCR)</span>
                </div>
                <pre
                  style={{
                    backgroundColor: '#f8fafc',
                    border: '1px solid var(--border)',
                    padding: '12px',
                    borderRadius: '12px',
                    fontSize: '11.5px',
                    fontFamily: 'monospace',
                    whiteSpace: 'pre-wrap',
                    color: 'var(--text-primary)',
                    lineHeight: '1.4'
                  }}
                >
                  {selectedRecord.extractedInfo || 'Analyzing document fields... Extracted parameters will display once completed.'}
                </pre>
              </div>

              {/* Pharmacy checkout recommendations based on report */}
              {selectedRecord.status === 'Verified' && (
                <div
                  style={{
                    marginTop: '16px',
                    padding: '12px',
                    backgroundColor: 'rgba(27, 82, 224, 0.05)',
                    border: '1px solid rgba(27, 82, 224, 0.1)',
                    borderRadius: '12px'
                  }}
                >
                  <h5 style={{ fontSize: '12.5px', color: 'var(--primary)', marginBottom: '4px', fontWeight: '700' }}>Prescription Match Pharmacy</h5>
                  <p style={{ fontSize: '11.5px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    Matching medication is approved. You can buy Paracetamol or Multivitamins in the store.
                  </p>
                  <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '11.5px', width: 'auto', borderRadius: '8px' }} onClick={() => { setSelectedRecord(null); setScreen('pharmacy'); }}>
                    Shop Now
                  </button>
                </div>
              )}
            </div>

            <button className="btn btn-secondary" onClick={() => setSelectedRecord(null)}>
              Close Review
            </button>
          </div>
        </div>
      )}

      {/* Upload Simulation Dialog Modal */}
      {showUploadModal && (
        <div className="modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ borderRadius: '24px', padding: '24px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '16px', textAlign: 'left' }}>Upload Simulation Panel</h3>

            {/* Quick simulators */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px', textAlign: 'left' }}>
                Select a Mock File to Simulate Automated OCR
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start', fontSize: '12.5px', padding: '10px' }}
                  onClick={() => handleUploadSimulate('blood')}
                >
                  <FileText size={16} className="color-primary" style={{ marginRight: '6px' }} />
                  Simulate Complete Blood Test (PDF)
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start', fontSize: '12.5px', padding: '10px' }}
                  onClick={() => handleUploadSimulate('covid')}
                >
                  <FileText size={16} className="color-primary" style={{ marginRight: '6px' }} />
                  Simulate Rapid Covid-19 Result (JPG)
                </button>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', padding: '16px 0 0 0', margin: '0' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px', textAlign: 'left' }}>
                Or enter details manually:
              </div>
              <form onSubmit={handleCustomUploadSubmit}>
                <div className="form-group">
                  <label className="form-label">Record Title</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="General Allergy Consultation"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Prescribing Doctor</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Dr. Michael Smith"
                    value={docName}
                    onChange={(e) => setDocName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">File Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="allergy_script.png"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowUploadModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Upload Record
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
