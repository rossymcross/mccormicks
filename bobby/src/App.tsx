import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { BookingForm } from './components/BookingForm';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';
import { BookingModal } from './components/booking/BookingModal';
import { 
  AdminLogin, 
  AdminLayout, 
  Dashboard, 
  Appointments, 
  Customers, 
  Settings 
} from './pages/admin';

// Protected Route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#E4002B]"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }
  
  return <>{children}</>;
}

// Main website component
function MainWebsite() {
  const [bookingOpen, setBookingOpen] = useState(false);
  
  // Expose booking modal opener to window for buttons
  React.useEffect(() => {
    (window as any).openBookingModal = () => setBookingOpen(true);
    return () => {
      delete (window as any).openBookingModal;
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header onBookClick={() => setBookingOpen(true)} />
      <main>
        <Hero onBookClick={() => setBookingOpen(true)} />
        <About />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <BookingForm onBookClick={() => setBookingOpen(true)} />
        <LocationContact />
      </main>
      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename="/bwmotors">
        <Routes>
          {/* Main Website */}
          <Route path="/" element={<MainWebsite />} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="customers" element={<Customers />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          
          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
