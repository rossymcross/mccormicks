import React, { createContext, useContext, useState } from 'react';
import type { Service } from '../types/database';

interface BookingState {
  step: 'service' | 'date' | 'time' | 'details' | 'verify' | 'confirmed';
  selectedService: Service | null;
  selectedDate: Date | null;
  selectedTime: string | null;
  customerDetails: {
    name: string;
    phone: string;
    email: string;
    vehicleRegistration: string;
    vehicleMake: string;
    vehicleModel: string;
    notes: string;
  };
  appointmentId: string | null;
}

interface BookingContextType {
  booking: BookingState;
  setStep: (step: BookingState['step']) => void;
  setSelectedService: (service: Service | null) => void;
  setSelectedDate: (date: Date | null) => void;
  setSelectedTime: (time: string | null) => void;
  setCustomerDetails: (details: Partial<BookingState['customerDetails']>) => void;
  setAppointmentId: (id: string | null) => void;
  resetBooking: () => void;
}

const initialState: BookingState = {
  step: 'service',
  selectedService: null,
  selectedDate: null,
  selectedTime: null,
  customerDetails: {
    name: '',
    phone: '',
    email: '',
    vehicleRegistration: '',
    vehicleMake: '',
    vehicleModel: '',
    notes: '',
  },
  appointmentId: null,
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [booking, setBooking] = useState<BookingState>(initialState);

  const setStep = (step: BookingState['step']) => {
    setBooking(prev => ({ ...prev, step }));
  };

  const setSelectedService = (service: Service | null) => {
    setBooking(prev => ({ ...prev, selectedService: service }));
  };

  const setSelectedDate = (date: Date | null) => {
    setBooking(prev => ({ ...prev, selectedDate: date }));
  };

  const setSelectedTime = (time: string | null) => {
    setBooking(prev => ({ ...prev, selectedTime: time }));
  };

  const setCustomerDetails = (details: Partial<BookingState['customerDetails']>) => {
    setBooking(prev => ({
      ...prev,
      customerDetails: { ...prev.customerDetails, ...details },
    }));
  };

  const setAppointmentId = (id: string | null) => {
    setBooking(prev => ({ ...prev, appointmentId: id }));
  };

  const resetBooking = () => {
    setBooking(initialState);
  };

  return (
    <BookingContext.Provider
      value={{
        booking,
        setStep,
        setSelectedService,
        setSelectedDate,
        setSelectedTime,
        setCustomerDetails,
        setAppointmentId,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}

