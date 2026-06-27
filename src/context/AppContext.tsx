import React, { createContext, useContext, useState } from 'react';

export type Role = 'patient' | 'doctor' | 'admin';
export type Screen = 'login' | 'dashboard' | 'doctors' | 'booking' | 'records' | 'pharmacy' | 'chat' | 'admin';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  experience: number;
  rating: number;
  availability: string;
  initials: string;
  avatarColor: string;
  fee: number;
  approved?: boolean;
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  hospital: string;
  date: string;
  time: string;
  fee: number;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
}

export interface MedicalRecord {
  id: string;
  title: string;
  doctorName: string;
  date: string;
  status: 'Verified' | 'Pending';
  extractedInfo?: string;
  fileName?: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  requiresPrescription: boolean;
  image?: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  text: string;
  read: boolean;
  time: string;
}

interface AppContextProps {
  role: Role;
  currentScreen: Screen;
  user: { name: string; email: string; phone?: string; avatar: string } | null;
  selectedDoctor: Doctor | null;
  appointments: Appointment[];
  records: MedicalRecord[];
  cart: CartItem[];
  messages: Message[];
  notifications: NotificationItem[];
  doctorsList: Doctor[];
  login: (role: Role, identifier: string, nameInput?: string) => void;
  logout: () => void;
  setScreen: (screen: Screen) => void;
  setSelectedDoctor: (doc: Doctor | null) => void;
  addAppointment: (date: string, time: string) => void;
  cancelAppointment: (id: string) => void;
  addRecord: (title: string, doctorName: string, fileName: string) => void;
  addToCart: (med: { id: string; name: string; price: number; requiresPrescription: boolean }) => void;
  removeFromCart: (id: string) => void;
  updateCartQty: (id: string, delta: number) => void;
  clearCart: () => void;
  sendChatMessage: (text: string) => void;
  approveDoctor: (id: string) => void;
  addDoctor: (name: string, specialty: string, hospital: string, experience: number, fee: number) => void;
  markNotificationsRead: () => void;
}

const defaultDoctors: Doctor[] = [
  { id: 'd1', name: 'Dr. Emily Chen', specialty: 'Cardiologist', hospital: 'City Hospital, Downtown', experience: 12, rating: 4.9, availability: 'Available Tomorrow', initials: 'EC', avatarColor: 'linear-gradient(135deg, #3a7bd5, #3a6073)', fee: 400, approved: true },
  { id: 'd2', name: 'Dr. Sarah Johnson', specialty: 'Pediatrician', hospital: 'Children Hospital', experience: 10, rating: 4.7, availability: 'Available Today', initials: 'SJ', avatarColor: 'linear-gradient(135deg, #11998e, #38ef7d)', fee: 300, approved: true },
  { id: 'd3', name: 'Dr. James Wilson', specialty: 'Orthopedic', hospital: 'Bone & Joint Center', experience: 18, rating: 4.6, availability: 'Available in 2 days', initials: 'JW', avatarColor: 'linear-gradient(135deg, #f857a6, #ff5858)', fee: 500, approved: true },
  { id: 'd4', name: 'Dr. Michael Smith', specialty: 'Dermatologist', hospital: 'Skin Care Clinic', experience: 12, rating: 4.9, availability: 'Available Tomorrow', initials: 'MS', avatarColor: 'linear-gradient(135deg, #8a2387, #e94057, #f27121)', fee: 450, approved: true },
  { id: 'd5', name: 'Dr. Rajesh Varma', specialty: 'Cardiologist', hospital: 'Apollo Heart Clinic', experience: 22, rating: 4.9, availability: 'Available Today', initials: 'RV', avatarColor: 'linear-gradient(135deg, #f9d423, #ff4e50)', fee: 600, approved: true },
  { id: 'd6', name: 'Dr. Priya Sharma', specialty: 'Pediatrician', hospital: 'Lotus Children Clinic', experience: 14, rating: 4.8, availability: 'Available Tomorrow', initials: 'PS', avatarColor: 'linear-gradient(135deg, #02aab0, #00cdac)', fee: 350, approved: true },
  { id: 'd7', name: 'Dr. Amit Patel', specialty: 'Orthopedic', hospital: 'Ortho Care Hospital', experience: 16, rating: 4.7, availability: 'Available Today', initials: 'AP', avatarColor: 'linear-gradient(135deg, #da22ff, #9733ee)', fee: 450, approved: true },
  { id: 'd8', name: 'Dr. Neha Gupta', specialty: 'Dermatologist', hospital: 'Skin & Hair Clinic', experience: 8, rating: 4.6, availability: 'Available in 3 days', initials: 'NG', avatarColor: 'linear-gradient(135deg, #30cfd0, #330867)', fee: 300, approved: true },
  { id: 'd9', name: 'Dr. Anna Taylor', specialty: 'Neurologist', hospital: 'Brain & Nerve Inst.', experience: 15, rating: 4.8, availability: 'Available Today', initials: 'AT', avatarColor: 'linear-gradient(135deg, #4776e6, #8e54e9)', fee: 600, approved: false }
];

const defaultAppointments: Appointment[] = [
  { id: 'a1', doctorName: 'Dr. Emily Chen', specialty: 'Cardiologist', hospital: 'City Hospital, Downtown', date: 'Mon 15', time: '10:00 AM', fee: 400, status: 'Upcoming' }
];

const defaultRecords: MedicalRecord[] = [
  { id: 'r1', title: 'Blood Test Report', doctorName: 'Dr. Sarah Johnson', date: 'Jan 10, 2026', status: 'Verified', extractedInfo: 'Hemoglobin: 14.2 g/dL (Normal). Vitamin D: 32 ng/mL (Adequate). Thyroid Profile: Normal.' },
  { id: 'r2', title: 'Cardiology ECG Summary', doctorName: 'Dr. Emily Chen', date: 'Feb 24, 2026', status: 'Verified', extractedInfo: 'Heart Rate: 72 bpm. Sinus Rhythm: Normal. No ST-segment abnormalities detected.' }
];

const defaultNotifications: NotificationItem[] = [
  { id: 'n1', text: 'Welcome to the Smart Doctor Healthcare System.', read: false, time: 'Just now' },
  { id: 'n2', text: 'Your appointment with Dr. Emily Chen is confirmed for Mon 15 March at 10:00 AM.', read: false, time: '2 hours ago' }
];

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<Role>('patient');
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [user, setUser] = useState<{ name: string; email: string; phone?: string; avatar: string } | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>(defaultAppointments);
  const [records, setRecords] = useState<MedicalRecord[]>(defaultRecords);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [doctorsList, setDoctorsList] = useState<Doctor[]>(defaultDoctors);
  const [notifications, setNotifications] = useState<NotificationItem[]>(defaultNotifications);
  const [messages, setMessages] = useState<Message[]>([
    { id: 'm1', sender: 'ai', text: 'Hello! I am your AI Health Assistant. How can I help you today? You can ask me about symptoms, medical definitions, or guidelines.', timestamp: '10:00 AM' }
  ]);

  const login = (selectedRole: Role, identifier: string, nameInput?: string) => {
    setRoleState(selectedRole);
    if (selectedRole === 'patient') {
      const displayName = nameInput || 'Sarah Johnson';
      setUser({
        name: displayName,
        email: identifier.includes('@') ? identifier : 'sarah.j@example.com',
        phone: !identifier.includes('@') ? identifier : '+1 (555) 019-2834',
        avatar: displayName.split(' ').map(n => n[0]).join('').toUpperCase() || 'SJ'
      });
      setCurrentScreen('dashboard');
    } else if (selectedRole === 'doctor') {
      setUser({
        name: 'Dr. Emily Chen',
        email: 'emily.chen@cityhospital.com',
        avatar: 'EC'
      });
      setCurrentScreen('dashboard'); // Redirect to dashboard, inside, it renders the DoctorDashboard
    } else {
      setUser({
        name: 'Admin Chief',
        email: 'admin@smartdoctor.com',
        avatar: 'AD'
      });
      setCurrentScreen('admin');
    }
    
    // Add notification about login
    const finalName = selectedRole === 'doctor' ? 'Dr. Emily Chen' : selectedRole === 'admin' ? 'Administrator' : (nameInput || 'Sarah Johnson');
    addSystemNotification(`Logged in successfully as ${finalName}.`);
  };

  const logout = () => {
    setUser(null);
    setRoleState('patient');
    setCurrentScreen('login');
    setSelectedDoctor(null);
    setCart([]);
  };

  const setScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const addSystemNotification = (text: string) => {
    const newNotif: NotificationItem = {
      id: 'n_' + Date.now(),
      text,
      read: false,
      time: 'Just now'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const addAppointment = (date: string, time: string) => {
    if (!selectedDoctor) return;
    const newApp: Appointment = {
      id: 'a_' + Date.now(),
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      hospital: selectedDoctor.hospital,
      date,
      time,
      fee: selectedDoctor.fee,
      status: 'Upcoming'
    };
    setAppointments(prev => [newApp, ...prev]);
    addSystemNotification(`Appointment booked with ${selectedDoctor.name} on ${date} at ${time}.`);
    setCurrentScreen('dashboard');
  };

  const cancelAppointment = (id: string) => {
    setAppointments(prev =>
      prev.map(app => (app.id === id ? { ...app, status: 'Cancelled' as const } : app))
    );
    const cancelledApp = appointments.find(a => a.id === id);
    if (cancelledApp) {
      addSystemNotification(`Appointment with ${cancelledApp.doctorName} was cancelled.`);
    }
  };

  const addRecord = (title: string, doctorName: string, fileName: string) => {
    // Simulate smart OCR text extraction based on filename or text
    let mockExtracted = 'No text detected.';
    if (fileName.toLowerCase().includes('blood')) {
      mockExtracted = 'Analyzed Blood Test Panel:\n• Hemoglobin: 13.8 g/dL\n• White Blood Cells: 6.5 x10^3/uL\n• Platelets: 250 x10^3/uL\n• Cholesterol: 195 mg/dL (Desirable)';
    } else if (fileName.toLowerCase().includes('covid') || fileName.toLowerCase().includes('rapid')) {
      mockExtracted = 'Rapid Test Result:\n• SARS-CoV-2 Antigen: NEGATIVE\n• Control Line: Present (Valid Test)';
    } else {
      mockExtracted = `Extracted Medical Summary from "${title}":\n• Document Type: Patient Health Summary\n• Patient Name: Sarah Johnson\n• Diagnostic Notes: Clear lung sounds, patient reports minor seasonal allergy symptoms. Recommended over-the-counter antihistamines.`;
    }

    const newRec: MedicalRecord = {
      id: 'r_' + Date.now(),
      title,
      doctorName,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Pending',
      extractedInfo: mockExtracted,
      fileName
    };
    setRecords(prev => [newRec, ...prev]);
    addSystemNotification(`New medical record "${title}" uploaded and analysis queued.`);
    
    // Auto-approve after 3 seconds for simulation
    setTimeout(() => {
      setRecords(prev =>
        prev.map(r => (r.id === newRec.id ? { ...r, status: 'Verified' as const } : r))
      );
      addSystemNotification(`Medical record "${title}" has been successfully verified by automated check.`);
    }, 4000);
  };

  const addToCart = (med: { id: string; name: string; price: number; requiresPrescription: boolean }) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === med.id);
      if (existing) {
        return prev.map(item => (item.id === med.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...med, qty: 1 }];
    });
    addSystemNotification(`${med.name} added to pharmacy cart.`);
  };

  const removeFromCart = (id: string) => {
    const item = cart.find(i => i.id === id);
    setCart(prev => prev.filter(item => item.id !== id));
    if (item) {
      addSystemNotification(`${item.name} removed from cart.`);
    }
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.id === id) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : item;
          }
          return item;
        })
        .filter(item => item.qty > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const sendChatMessage = (text: string) => {
    const userMsg: Message = {
      id: 'msg_' + Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);

    // Simulate AI response
    setTimeout(() => {
      let reply = "I'm sorry, I didn't quite catch that. Can you explain your symptom or health query in more detail?";
      const lower = text.toLowerCase();

      if (lower.includes('headache') || lower.includes('migraine')) {
        reply = "A headache can be triggered by stress, dehydration, lack of sleep, or eye strain. I recommend drinking glass of water, resting in a quiet, dark room, and applying a cold compress to your forehead. If it persists or is accompanied by stiffness in the neck or confusion, please seek immediate medical attention.";
      } else if (lower.includes('fever') || lower.includes('temperature')) {
        reply = "A fever is usually a sign that your body is fighting off an infection. Rest, stay hydrated, and dress in light clothing. For adults, over-the-counter fever reducers like Paracetamol or Ibuprofen may help. Seek immediate medical attention if your temperature exceeds 103°F (39.4°C) or lasts more than 3 days.";
      } else if (lower.includes('prescription') || lower.includes('upload')) {
        reply = "You can securely upload your prescription in the 'Records' screen by using our automated OCR reader. Once uploaded, the system will verify it so you can order matching medicines instantly in our Pharmacy store.";
      } else if (lower.includes('appointment') || lower.includes('book') || lower.includes('doctor')) {
        reply = "To book an appointment, go back to your Dashboard, tap 'Book Appointment', find your preferred doctor, select an available date/time slot, and confirm the booking.";
      } else if (lower.includes('hello') || lower.includes('hi ') || lower.includes('hey')) {
        reply = "Hello there! How can I assist you with your health today? You can describe any symptoms you are experiencing, ask about medicines, or navigate our app.";
      } else if (lower.includes('bp') || lower.includes('blood pressure')) {
        reply = "Your blood pressure is showing 120/80 mmHg in your vitals, which is in the optimal normal range. To maintain healthy blood pressure, consume a low-sodium diet, exercise regularly, and manage stress.";
      }

      const aiMsg: Message = {
        id: 'msg_ai_' + Date.now(),
        sender: 'ai',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1500);
  };

  const approveDoctor = (id: string) => {
    setDoctorsList(prev =>
      prev.map(doc => (doc.id === id ? { ...doc, approved: true } : doc))
    );
    const approvedDoc = doctorsList.find(d => d.id === id);
    if (approvedDoc) {
      addSystemNotification(`${approvedDoc.name} has been approved to practice in the system.`);
    }
  };

  const addDoctor = (name: string, specialty: string, hospital: string, experience: number, fee: number) => {
    const newDoc: Doctor = {
      id: 'd_' + Date.now(),
      name,
      specialty,
      hospital,
      experience,
      rating: 5.0,
      availability: 'Available Today',
      initials: name.split(' ').slice(1).map(n => n[0]).join('').toUpperCase() || 'Dr',
      avatarColor: 'linear-gradient(135deg, #1e3c72, #2a5298)',
      fee,
      approved: false
    };
    setDoctorsList(prev => [...prev, newDoc]);
    addSystemNotification(`${name} has requested system registration. Pending admin approval.`);
  };

  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider
      value={{
        role,
        currentScreen,
        user,
        selectedDoctor,
        appointments,
        records,
        cart,
        messages,
        notifications,
        doctorsList,
        login,
        logout,
        setScreen,
        setSelectedDoctor,
        addAppointment,
        cancelAppointment,
        addRecord,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        sendChatMessage,
        approveDoctor,
        addDoctor,
        markNotificationsRead
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
