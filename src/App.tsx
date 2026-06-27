import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Login } from './components/Login';
import { PatientDashboard } from './components/PatientDashboard';
import { DoctorSearch } from './components/DoctorSearch';
import { Booking } from './components/Booking';
import { Records } from './components/Records';
import { Pharmacy } from './components/Pharmacy';
import { AIChat } from './components/AIChat';
import { DoctorDashboard } from './components/DoctorDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { Navbar } from './components/Navbar';

const MainAppContent: React.FC = () => {
  const { currentScreen, role } = useApp();

  // If not logged in, render the login page directly (no wrapper device frame needed for landing)
  if (currentScreen === 'login') {
    return (
      <div className="app-frame" style={{ height: 'auto', minHeight: '680px' }}>
        <Login />
      </div>
    );
  }

  // Role-based Layout wrappers
  return (
    <div className="app-frame">
      {role === 'patient' ? (
        <>
          {/* Patient Views */}
          <div className="app-content" style={{ padding: currentScreen === 'booking' ? '0' : '0 0 72px 0' }}>
            {currentScreen === 'dashboard' && <PatientDashboard />}
            {currentScreen === 'doctors' && <DoctorSearch />}
            {currentScreen === 'booking' && <Booking />}
            {currentScreen === 'records' && <Records />}
            {currentScreen === 'pharmacy' && <Pharmacy />}
            {currentScreen === 'chat' && <AIChat />}
          </div>
          {/* Bottom Navigation (Hidden on booking page to avoid footer clashes) */}
          {currentScreen !== 'booking' && <Navbar />}
        </>
      ) : role === 'doctor' ? (
        <div className="app-content" style={{ padding: '0' }}>
          <DoctorDashboard />
        </div>
      ) : (
        <div className="app-content" style={{ padding: '0' }}>
          <AdminDashboard />
        </div>
      )}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
};

export default App;
