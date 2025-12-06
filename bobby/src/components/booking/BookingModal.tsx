import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useBooking, BookingProvider } from '../../contexts/BookingContext';
import { format, addDays, isBefore, isAfter, startOfDay, parseISO, addMinutes, isSameDay } from 'date-fns';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Check, 
  Loader2,
  Car,
  User,
  Phone,
  Mail,
  MessageSquare,
  Calendar,
  CheckCircle
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import type { Service, BusinessSettings, BusinessHours, BlockedDate } from '../../types/database';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function BookingFlow({ onClose }: { onClose: () => void }) {
  const { booking, setStep, setSelectedService, setSelectedDate, setSelectedTime, setCustomerDetails, setAppointmentId, resetBooking } = useBooking();
  
  const [services, setServices] = useState<Service[]>([]);
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [businessHours, setBusinessHours] = useState<BusinessHours[]>([]);
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([]);
  const [existingAppointments, setExistingAppointments] = useState<{date: string; start_time: string; end_time: string}[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [verificationError, setVerificationError] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    fetchData();
    return () => resetBooking();
  }, []);

  const fetchData = async () => {
    const [servicesRes, settingsRes, hoursRes, blockedRes] = await Promise.all([
      supabase.from('services').select('*').eq('is_active', true).order('display_order'),
      supabase.from('business_settings').select('*').single(),
      supabase.from('business_hours').select('*').order('day_of_week'),
      supabase.from('blocked_dates').select('*'),
    ]);

    setServices(servicesRes.data || []);
    setSettings(settingsRes.data);
    setBusinessHours(hoursRes.data || []);
    setBlockedDates(blockedRes.data || []);
    setLoading(false);
  };

  const fetchAppointmentsForMonth = async (month: Date) => {
    const start = format(startOfDay(month), 'yyyy-MM-dd');
    const end = format(addDays(month, 45), 'yyyy-MM-dd');
    
    const { data } = await supabase
      .from('appointments')
      .select('date, start_time, end_time')
      .gte('date', start)
      .lte('date', end)
      .neq('status', 'cancelled');
    
    setExistingAppointments(data || []);
  };

  useEffect(() => {
    fetchAppointmentsForMonth(currentMonth);
  }, [currentMonth]);

  const isDateAvailable = (date: Date) => {
    if (!settings) return false;
    
    const today = startOfDay(new Date());
    const minDate = addDays(today, Math.ceil(settings.min_booking_notice_hours / 24));
    const maxDate = addDays(today, settings.max_booking_advance_days);
    
    if (isBefore(date, minDate) || isAfter(date, maxDate)) return false;
    
    const dayOfWeek = date.getDay();
    const hours = businessHours.find(h => h.day_of_week === dayOfWeek);
    if (!hours?.is_open) return false;
    
    const dateStr = format(date, 'yyyy-MM-dd');
    if (blockedDates.some(b => b.date === dateStr && !b.start_time)) return false;
    
    return true;
  };

  const getAvailableSlots = (date: Date) => {
    if (!settings || !booking.selectedService) return [];
    
    const dayOfWeek = date.getDay();
    const hours = businessHours.find(h => h.day_of_week === dayOfWeek);
    if (!hours?.is_open || !hours.open_time || !hours.close_time) return [];
    
    const slots: string[] = [];
    const dateStr = format(date, 'yyyy-MM-dd');
    const serviceDuration = booking.selectedService.duration_minutes;
    const buffer = settings.buffer_minutes;
    
    // Parse opening hours
    const [openHour, openMin] = hours.open_time.split(':').map(Number);
    const [closeHour, closeMin] = hours.close_time.split(':').map(Number);
    
    let slotStart = new Date(date);
    slotStart.setHours(openHour, openMin, 0, 0);
    
    const closeTime = new Date(date);
    closeTime.setHours(closeHour, closeMin, 0, 0);
    
    // Get appointments for this date
    const dayAppointments = existingAppointments.filter(a => a.date === dateStr);
    
    // Get blocked time ranges for this date
    const dayBlocks = blockedDates.filter(b => b.date === dateStr && b.start_time);
    
    while (slotStart < closeTime) {
      const slotEnd = addMinutes(slotStart, serviceDuration);
      
      // Check if slot ends before closing
      if (slotEnd > closeTime) break;
      
      const slotStartStr = format(slotStart, 'HH:mm');
      const slotEndStr = format(slotEnd, 'HH:mm');
      
      // Check for conflicts with existing appointments
      const hasConflict = dayAppointments.some(apt => {
        const aptStart = apt.start_time.slice(0, 5);
        const aptEnd = apt.end_time.slice(0, 5);
        return !(slotEndStr <= aptStart || slotStartStr >= aptEnd);
      });
      
      // Check for blocked time ranges
      const isBlocked = dayBlocks.some(block => {
        if (!block.start_time || !block.end_time) return false;
        const blockStart = block.start_time.slice(0, 5);
        const blockEnd = block.end_time.slice(0, 5);
        return !(slotEndStr <= blockStart || slotStartStr >= blockEnd);
      });
      
      if (!hasConflict && !isBlocked) {
        slots.push(slotStartStr);
      }
      
      // Move to next slot (service duration + buffer)
      slotStart = addMinutes(slotStart, serviceDuration + buffer);
    }
    
    return slots;
  };

  const sendVerificationCode = async () => {
    setSubmitting(true);
    setVerificationError('');
    
    // Generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store in database
    const { error } = await supabase.from('verification_codes').insert({
      phone: booking.customerDetails.phone,
      code,
      expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 min expiry
      attempts: 0,
      is_used: false,
    });
    
    if (error) {
      setVerificationError('Failed to send verification code');
      setSubmitting(false);
      return;
    }
    
    // In production, send via Twilio
    // For now, log to console (dev mode)
    console.log('📱 Verification code for', booking.customerDetails.phone, ':', code);
    
    setVerificationSent(true);
    setSubmitting(false);
  };

  const verifyCode = async () => {
    setSubmitting(true);
    setVerificationError('');
    
    const { data, error } = await supabase
      .from('verification_codes')
      .select('*')
      .eq('phone', booking.customerDetails.phone)
      .eq('code', verificationCode)
      .eq('is_used', false)
      .gt('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .single();
    
    if (error || !data) {
      setVerificationError('Invalid or expired code');
      setSubmitting(false);
      return;
    }
    
    // Mark code as used
    await supabase.from('verification_codes').update({ is_used: true }).eq('id', data.id);
    
    // Create or update customer
    let customerId: string;
    const { data: existingCustomer } = await supabase
      .from('customers')
      .select('id')
      .eq('phone', booking.customerDetails.phone)
      .single();
    
    if (existingCustomer) {
      customerId = existingCustomer.id;
      await supabase.from('customers').update({
        name: booking.customerDetails.name,
        email: booking.customerDetails.email || null,
        vehicle_registration: booking.customerDetails.vehicleRegistration || null,
        vehicle_make: booking.customerDetails.vehicleMake || null,
        vehicle_model: booking.customerDetails.vehicleModel || null,
        is_verified: true,
      }).eq('id', customerId);
    } else {
      const { data: newCustomer } = await supabase.from('customers').insert({
        phone: booking.customerDetails.phone,
        name: booking.customerDetails.name,
        email: booking.customerDetails.email || null,
        vehicle_registration: booking.customerDetails.vehicleRegistration || null,
        vehicle_make: booking.customerDetails.vehicleMake || null,
        vehicle_model: booking.customerDetails.vehicleModel || null,
        is_verified: true,
      }).select().single();
      customerId = newCustomer!.id;
    }
    
    // Create appointment
    const endTime = addMinutes(
      parseISO(`${format(booking.selectedDate!, 'yyyy-MM-dd')}T${booking.selectedTime}`),
      booking.selectedService!.duration_minutes
    );
    
    const { data: appointment, error: aptError } = await supabase.from('appointments').insert({
      customer_id: customerId,
      service_id: booking.selectedService!.id,
      date: format(booking.selectedDate!, 'yyyy-MM-dd'),
      start_time: booking.selectedTime,
      end_time: format(endTime, 'HH:mm'),
      status: 'confirmed',
      notes: booking.customerDetails.notes || null,
      vehicle_registration: booking.customerDetails.vehicleRegistration || null,
      vehicle_make: booking.customerDetails.vehicleMake || null,
      vehicle_model: booking.customerDetails.vehicleModel || null,
    }).select().single();
    
    if (aptError) {
      setVerificationError('Failed to create appointment');
      setSubmitting(false);
      return;
    }
    
    setAppointmentId(appointment!.id);
    setStep('confirmed');
    setSubmitting(false);
  };

  const renderServiceSelection = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">Select a Service</h3>
      <div className="space-y-3">
        {services.map(service => (
          <button
            key={service.id}
            onClick={() => {
              setSelectedService(service);
              setStep('date');
            }}
            className={`w-full p-4 rounded-xl border text-left transition-all ${
              booking.selectedService?.id === service.id
                ? 'border-[#E4002B] bg-[#E4002B]/10'
                : 'border-zinc-700 hover:border-zinc-600 bg-zinc-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">{service.name}</p>
                {service.description && (
                  <p className="text-sm text-zinc-400 mt-1">{service.description}</p>
                )}
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{service.duration_minutes} min</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderDateSelection = () => {
    const slots = booking.selectedDate ? getAvailableSlots(booking.selectedDate) : [];
    
    return (
      <div className="space-y-4">
        <button 
          onClick={() => setStep('service')}
          className="flex items-center gap-2 text-zinc-400 hover:text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        
        <div className="bg-zinc-800 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#E4002B]/20 flex items-center justify-center">
            <Clock className="w-5 h-5 text-[#E4002B]" />
          </div>
          <div>
            <p className="text-white font-medium">{booking.selectedService?.name}</p>
            <p className="text-sm text-zinc-400">{booking.selectedService?.duration_minutes} minutes</p>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-white">Select Date & Time</h3>
        
        {/* Calendar */}
        <div className="bg-zinc-800 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <span className="font-medium text-white">{format(currentMonth, 'MMMM yyyy')}</span>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentMonth(addDays(currentMonth, -30))}
                className="h-8 w-8 text-zinc-400"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentMonth(addDays(currentMonth, 30))}
                className="h-8 w-8 text-zinc-400"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-1 text-center">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i} className="text-xs text-zinc-500 py-1">{d}</div>
            ))}
            {Array.from({ length: 35 }, (_, i) => {
              const date = addDays(startOfDay(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1)), i - new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay());
              const isCurrentMonth = date.getMonth() === currentMonth.getMonth();
              const available = isDateAvailable(date);
              const isSelected = booking.selectedDate && isSameDay(date, booking.selectedDate);
              
              return (
                <button
                  key={i}
                  disabled={!available || !isCurrentMonth}
                  onClick={() => {
                    setSelectedDate(date);
                    setSelectedTime(null);
                  }}
                  className={`p-2 text-sm rounded-lg transition-colors ${
                    !isCurrentMonth ? 'text-zinc-700' :
                    !available ? 'text-zinc-600 cursor-not-allowed' :
                    isSelected ? 'bg-[#E4002B] text-white' :
                    'text-white hover:bg-zinc-700'
                  }`}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slots */}
        {booking.selectedDate && (
          <div>
            <p className="text-sm text-zinc-400 mb-3">
              Available times for {format(booking.selectedDate, 'EEEE, MMMM d')}
            </p>
            {slots.length === 0 ? (
              <p className="text-zinc-500 text-center py-4">No available slots</p>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {slots.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                      booking.selectedTime === time
                        ? 'bg-[#E4002B] text-white'
                        : 'bg-zinc-800 text-white hover:bg-zinc-700'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {booking.selectedTime && (
          <Button
            onClick={() => setStep('details')}
            className="w-full bg-[#E4002B] hover:bg-[#c40025]"
          >
            Continue
          </Button>
        )}
      </div>
    );
  };

  const renderDetailsForm = () => (
    <div className="space-y-4">
      <button 
        onClick={() => setStep('date')}
        className="flex items-center gap-2 text-zinc-400 hover:text-white"
      >
        <ChevronLeft className="w-4 h-4" />
        Back
      </button>

      {/* Summary */}
      <div className="bg-zinc-800 rounded-xl p-4 space-y-2">
        <div className="flex items-center gap-2 text-white">
          <Calendar className="w-4 h-4 text-[#E4002B]" />
          {booking.selectedDate && format(booking.selectedDate, 'EEEE, MMMM d, yyyy')}
        </div>
        <div className="flex items-center gap-2 text-white">
          <Clock className="w-4 h-4 text-[#E4002B]" />
          {booking.selectedTime} - {booking.selectedService?.name}
        </div>
      </div>

      <h3 className="text-lg font-semibold text-white">Your Details</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-zinc-400 mb-1">Full Name *</label>
          <Input
            value={booking.customerDetails.name}
            onChange={(e) => setCustomerDetails({ name: e.target.value })}
            placeholder="John Smith"
            className="bg-zinc-800 border-zinc-700 text-white"
          />
        </div>
        
        <div>
          <label className="block text-sm text-zinc-400 mb-1">Mobile Number *</label>
          <Input
            value={booking.customerDetails.phone}
            onChange={(e) => setCustomerDetails({ phone: e.target.value })}
            placeholder="07xxx xxxxxx"
            className="bg-zinc-800 border-zinc-700 text-white"
          />
          <p className="text-xs text-zinc-500 mt-1">We'll send a verification code to this number</p>
        </div>

        <div>
          <label className="block text-sm text-zinc-400 mb-1">Email (optional)</label>
          <Input
            type="email"
            value={booking.customerDetails.email}
            onChange={(e) => setCustomerDetails({ email: e.target.value })}
            placeholder="john@example.com"
            className="bg-zinc-800 border-zinc-700 text-white"
          />
        </div>

        {settings?.require_vehicle_details && (
          <>
            <div>
              <label className="block text-sm text-zinc-400 mb-1">Vehicle Registration</label>
              <Input
                value={booking.customerDetails.vehicleRegistration}
                onChange={(e) => setCustomerDetails({ vehicleRegistration: e.target.value.toUpperCase() })}
                placeholder="AB12 CDE"
                className="bg-zinc-800 border-zinc-700 text-white font-mono"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Make</label>
                <Input
                  value={booking.customerDetails.vehicleMake}
                  onChange={(e) => setCustomerDetails({ vehicleMake: e.target.value })}
                  placeholder="Suzuki"
                  className="bg-zinc-800 border-zinc-700 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Model</label>
                <Input
                  value={booking.customerDetails.vehicleModel}
                  onChange={(e) => setCustomerDetails({ vehicleModel: e.target.value })}
                  placeholder="Swift"
                  className="bg-zinc-800 border-zinc-700 text-white"
                />
              </div>
            </div>
          </>
        )}

        <div>
          <label className="block text-sm text-zinc-400 mb-1">Notes (optional)</label>
          <Textarea
            value={booking.customerDetails.notes}
            onChange={(e) => setCustomerDetails({ notes: e.target.value })}
            placeholder="Any additional information about your vehicle or the work needed..."
            className="bg-zinc-800 border-zinc-700 text-white resize-none"
            rows={3}
          />
        </div>
      </div>

      <Button
        onClick={() => {
          setStep('verify');
          sendVerificationCode();
        }}
        disabled={!booking.customerDetails.name || !booking.customerDetails.phone}
        className="w-full bg-[#E4002B] hover:bg-[#c40025]"
      >
        Verify & Book
      </Button>
    </div>
  );

  const renderVerification = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 rounded-full bg-[#E4002B]/20 flex items-center justify-center mx-auto">
        <Phone className="w-8 h-8 text-[#E4002B]" />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-white">Verify Your Phone</h3>
        <p className="text-zinc-400 mt-1">
          We've sent a 6-digit code to<br />
          <span className="text-white font-medium">{booking.customerDetails.phone}</span>
        </p>
      </div>

      <div>
        <Input
          value={verificationCode}
          onChange={(e) => {
            setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6));
            setVerificationError('');
          }}
          placeholder="000000"
          className="bg-zinc-800 border-zinc-700 text-white text-center text-2xl tracking-widest font-mono"
          maxLength={6}
        />
        {verificationError && (
          <p className="text-red-400 text-sm mt-2">{verificationError}</p>
        )}
      </div>

      <Button
        onClick={verifyCode}
        disabled={verificationCode.length !== 6 || submitting}
        className="w-full bg-[#E4002B] hover:bg-[#c40025]"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Verifying...
          </>
        ) : (
          'Confirm Booking'
        )}
      </Button>

      <button
        onClick={() => setStep('details')}
        className="text-zinc-400 hover:text-white text-sm"
      >
        Change phone number
      </button>
    </div>
  );

  const renderConfirmation = () => (
    <div className="space-y-6 text-center">
      <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
        <CheckCircle className="w-10 h-10 text-green-500" />
      </div>
      
      <div>
        <h3 className="text-xl font-semibold text-white">Booking Confirmed!</h3>
        <p className="text-zinc-400 mt-1">
          We look forward to seeing you
        </p>
      </div>

      <div className="bg-zinc-800 rounded-xl p-6 text-left space-y-3">
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-[#E4002B]" />
          <span className="text-white">
            {booking.selectedDate && format(booking.selectedDate, 'EEEE, MMMM d, yyyy')}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Clock className="w-5 h-5 text-[#E4002B]" />
          <span className="text-white">{booking.selectedTime}</span>
        </div>
        <div className="flex items-center gap-3">
          <Wrench className="w-5 h-5 text-[#E4002B]" />
          <span className="text-white">{booking.selectedService?.name}</span>
        </div>
      </div>

      <p className="text-sm text-zinc-400">
        A confirmation has been sent to your phone. If you need to cancel or reschedule, please call us.
      </p>

      <Button onClick={onClose} className="w-full bg-[#E4002B] hover:bg-[#c40025]">
        Done
      </Button>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-[#E4002B]" />
      </div>
    );
  }

  return (
    <div>
      {booking.step === 'service' && renderServiceSelection()}
      {booking.step === 'date' && renderDateSelection()}
      {booking.step === 'details' && renderDetailsForm()}
      {booking.step === 'verify' && renderVerification()}
      {booking.step === 'confirmed' && renderConfirmation()}
    </div>
  );
}

// Import Wrench icon
import { Wrench } from 'lucide-react';

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
      <div className="bg-zinc-900 rounded-2xl border border-zinc-800 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-zinc-900 p-4 border-b border-zinc-800 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-white">Book an Appointment</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="p-6">
          <BookingProvider>
            <BookingFlow onClose={onClose} />
          </BookingProvider>
        </div>
      </div>
    </div>
  );
}

