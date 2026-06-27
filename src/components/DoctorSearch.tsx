import React, { useState } from 'react';
import { ArrowLeft, Search, Calendar, Star, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Doctor } from '../context/AppContext';

export const DoctorSearch: React.FC = () => {
  const { doctorsList, setScreen, setSelectedDoctor } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  // Specialties list
  const specialties = ['All', 'Cardiologist', 'Pediatrician', 'Orthopedic', 'Dermatologist', 'Neurologist'];

  // Filter approved doctors by specialty & search query
  const filteredDoctors = doctorsList.filter(doc => {
    if (!doc.approved) return false;
    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSpecialty && matchesSearch;
  });

  const handleBookSelect = (doc: Doctor) => {
    setSelectedDoctor(doc);
    setScreen('booking');
  };

  return (
    <div>
      {/* Header */}
      <div className="app-header">
        <button className="btn-icon" onClick={() => setScreen('dashboard')}>
          <ArrowLeft size={20} />
        </button>
        <h2 className="header-title">Find Doctor</h2>
        <div style={{ width: '40px' }} /> {/* Spacer */}
      </div>

      <div style={{ padding: '20px' }}>
        {/* Search Input and Filter */}
        <div className="search-container">
          <div className="search-input-wrapper">
            <Search size={18} className="search-input-icon" />
            <input
              type="text"
              className="search-field"
              placeholder="Search doctor, specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="filter-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Categories Carousel */}
        <div className="category-tags">
          {specialties.map(spec => (
            <button
              key={spec}
              className={`category-tag ${selectedSpecialty === spec ? 'active' : ''}`}
              onClick={() => setSelectedSpecialty(spec)}
            >
              {spec}
            </button>
          ))}
        </div>

        {/* Doctor List */}
        <div>
          {filteredDoctors.length === 0 ? (
            <div className="card" style={{ padding: '32px', color: 'var(--text-muted)', textAlign: 'center' }}>
              No doctors found matching your search criteria.
            </div>
          ) : (
            filteredDoctors.map(doc => (
              <div key={doc.id} className="doc-card">
                <div className="doc-avatar" style={{ background: doc.avatarColor }}>
                  {doc.initials}
                </div>
                <div className="doc-info">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 className="doc-name">{doc.name}</h4>
                    <span className="rating-pill">
                      <Star size={12} fill="#eab308" strokeWidth={1} />
                      {doc.rating}
                    </span>
                  </div>
                  <div className="doc-specialty">{doc.specialty}</div>
                  <div className="doc-meta" style={{ marginBottom: '6px' }}>
                    <MapPin size={12} />
                    <span>{doc.hospital}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    <span className="badge badge-success" style={{ padding: '3px 8px', fontSize: '10px' }}>
                      {doc.availability}
                    </span>
                    <button className="doc-btn-book" onClick={() => handleBookSelect(doc)}>
                      <Calendar size={12} /> Book
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
