import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { format, parseISO, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths } from 'date-fns';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight,
  Plus,
  Phone,
  Mail,
  Car,
  Clock,
  X,
  Check,
  MoreVertical
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import type { AppointmentWithDetails, Service } from '../../types/database';

export function Appointments() {
  const [appointments, setAppointments] = useState<AppointmentWithDetails[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentWithDetails | null>(null);
  const [view, setView] = useState<'calendar' | 'list'>('calendar');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    fetchAppointments();
    fetchServices();
  }, [currentMonth]);

  const fetchAppointments = async () => {
    const start = format(startOfMonth(currentMonth), 'yyyy-MM-dd');
    const end = format(endOfMonth(currentMonth), 'yyyy-MM-dd');

    const { data } = await supabase
      .from('appointments_with_details')
      .select('*')
      .gte('date', start)
      .lte('date', end)
      .order('date')
      .order('start_time');

    setAppointments((data as AppointmentWithDetails[]) || []);
    setLoading(false);
  };

  const fetchServices = async () => {
    const { data } = await supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('display_order');
    setServices(data || []);
  };

  const updateAppointmentStatus = async (id: string, status: string) => {
    await supabase
      .from('appointments')
      .update({ 
        status, 
        ...(status === 'cancelled' ? { cancelled_at: new Date().toISOString() } : {})
      })
      .eq('id', id);
    
    fetchAppointments();
    setSelectedAppointment(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'completed': return 'bg-blue-500';
      case 'cancelled': return 'bg-red-500';
      case 'no_show': return 'bg-zinc-500';
      default: return 'bg-zinc-500';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500/20 text-green-400';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400';
      case 'completed': return 'bg-blue-500/20 text-blue-400';
      case 'cancelled': return 'bg-red-500/20 text-red-400';
      case 'no_show': return 'bg-zinc-500/20 text-zinc-400';
      default: return 'bg-zinc-500/20 text-zinc-400';
    }
  };

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const firstDayOfMonth = startOfMonth(currentMonth).getDay();
  const paddingDays = Array(firstDayOfMonth).fill(null);

  const getAppointmentsForDate = (date: Date) => {
    return appointments.filter(apt => 
      isSameDay(parseISO(apt.date), date) && apt.status !== 'cancelled'
    );
  };

  const filteredAppointments = selectedDate 
    ? appointments.filter(apt => {
        const matchesDate = isSameDay(parseISO(apt.date), selectedDate);
        const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
        return matchesDate && matchesStatus;
      })
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Appointments</h1>
          <p className="text-zinc-400 mt-1">Manage your bookings</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={view === 'calendar' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setView('calendar')}
            className={view === 'calendar' ? 'bg-[#E4002B]' : 'border-zinc-700 text-zinc-300'}
          >
            Calendar
          </Button>
          <Button
            variant={view === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setView('list')}
            className={view === 'list' ? 'bg-[#E4002B]' : 'border-zinc-700 text-zinc-300'}
          >
            List
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-zinc-900 rounded-xl border border-zinc-800 p-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">
              {format(currentMonth, 'MMMM yyyy')}
            </h2>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                className="text-zinc-400 hover:text-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setCurrentMonth(new Date());
                  setSelectedDate(new Date());
                }}
                className="text-zinc-400 hover:text-white"
              >
                Today
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                className="text-zinc-400 hover:text-white"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm font-medium text-zinc-500 py-2">
                {day}
              </div>
            ))}
            
            {paddingDays.map((_, i) => (
              <div key={`pad-${i}`} className="aspect-square" />
            ))}
            
            {days.map(day => {
              const dayAppointments = getAppointmentsForDate(day);
              const isSelected = selectedDate && isSameDay(day, selectedDate);
              const isToday = isSameDay(day, new Date());
              
              return (
                <button
                  key={day.toISOString()}
                  onClick={() => setSelectedDate(day)}
                  className={`aspect-square p-1 rounded-lg transition-colors relative ${
                    isSelected 
                      ? 'bg-[#E4002B] text-white' 
                      : isToday
                        ? 'bg-zinc-800 text-white'
                        : 'hover:bg-zinc-800 text-zinc-300'
                  }`}
                >
                  <span className="text-sm">{format(day, 'd')}</span>
                  {dayAppointments.length > 0 && (
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                      {dayAppointments.slice(0, 3).map((apt, i) => (
                        <div 
                          key={i} 
                          className={`w-1.5 h-1.5 rounded-full ${getStatusColor(apt.status)}`} 
                        />
                      ))}
                      {dayAppointments.length > 3 && (
                        <span className="text-[10px] text-zinc-400">+{dayAppointments.length - 3}</span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Day Detail / Appointments List */}
        <div className="bg-zinc-900 rounded-xl border border-zinc-800">
          <div className="p-4 border-b border-zinc-800">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-white">
                {selectedDate ? format(selectedDate, 'EEEE, MMM d') : 'Select a date'}
              </h3>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-sm bg-zinc-800 border-zinc-700 rounded-lg px-2 py-1 text-zinc-300"
              >
                <option value="all">All</option>
                <option value="confirmed">Confirmed</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="max-h-[500px] overflow-y-auto">
            {filteredAppointments.length === 0 ? (
              <div className="p-8 text-center">
                <Calendar className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
                <p className="text-zinc-400">No appointments</p>
              </div>
            ) : (
              <div className="divide-y divide-zinc-800">
                {filteredAppointments.map((apt) => (
                  <button
                    key={apt.id}
                    onClick={() => setSelectedAppointment(apt)}
                    className="w-full p-4 text-left hover:bg-zinc-800/50 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-1 h-full min-h-[60px] rounded-full ${getStatusColor(apt.status)}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-white">
                            {apt.start_time.slice(0, 5)} - {apt.end_time.slice(0, 5)}
                          </span>
                        </div>
                        <p className="text-white">{apt.customer_name}</p>
                        <p className="text-sm text-zinc-400">{apt.service_name}</p>
                        {apt.vehicle_registration && (
                          <p className="text-sm text-zinc-500 mt-1">{apt.vehicle_registration}</p>
                        )}
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusBadge(apt.status)}`}>
                        {apt.status}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Appointment Detail Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-zinc-900 rounded-2xl border border-zinc-800 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-zinc-800 flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">Appointment Details</h3>
                <p className="text-zinc-400 mt-1">
                  {format(parseISO(selectedAppointment.date), 'EEEE, MMMM d, yyyy')}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedAppointment(null)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="p-6 space-y-6">
              {/* Time & Service */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E4002B]/20 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#E4002B]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {selectedAppointment.start_time.slice(0, 5)} - {selectedAppointment.end_time.slice(0, 5)}
                  </p>
                  <p className="text-zinc-400">{selectedAppointment.service_name}</p>
                </div>
              </div>

              {/* Customer Info */}
              <div className="bg-zinc-800 rounded-xl p-4 space-y-3">
                <h4 className="font-medium text-white">Customer</h4>
                <p className="text-lg text-white">{selectedAppointment.customer_name}</p>
                <div className="flex items-center gap-2 text-zinc-400">
                  <Phone className="w-4 h-4" />
                  <a href={`tel:${selectedAppointment.customer_phone}`} className="hover:text-white">
                    {selectedAppointment.customer_phone}
                  </a>
                </div>
                {selectedAppointment.customer_email && (
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Mail className="w-4 h-4" />
                    <a href={`mailto:${selectedAppointment.customer_email}`} className="hover:text-white">
                      {selectedAppointment.customer_email}
                    </a>
                  </div>
                )}
              </div>

              {/* Vehicle Info */}
              {selectedAppointment.vehicle_registration && (
                <div className="bg-zinc-800 rounded-xl p-4 space-y-2">
                  <h4 className="font-medium text-white flex items-center gap-2">
                    <Car className="w-4 h-4" /> Vehicle
                  </h4>
                  <p className="text-white font-mono text-lg">{selectedAppointment.vehicle_registration}</p>
                  {(selectedAppointment.vehicle_make || selectedAppointment.vehicle_model) && (
                    <p className="text-zinc-400">
                      {selectedAppointment.vehicle_make} {selectedAppointment.vehicle_model}
                    </p>
                  )}
                </div>
              )}

              {/* Notes */}
              {selectedAppointment.notes && (
                <div className="bg-zinc-800 rounded-xl p-4">
                  <h4 className="font-medium text-white mb-2">Customer Notes</h4>
                  <p className="text-zinc-300">{selectedAppointment.notes}</p>
                </div>
              )}

              {/* Status */}
              <div>
                <h4 className="font-medium text-white mb-3">Status</h4>
                <div className="flex flex-wrap gap-2">
                  {['confirmed', 'completed', 'no_show', 'cancelled'].map(status => (
                    <Button
                      key={status}
                      variant={selectedAppointment.status === status ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateAppointmentStatus(selectedAppointment.id, status)}
                      className={
                        selectedAppointment.status === status
                          ? getStatusColor(status).replace('bg-', 'bg-') + ' text-white'
                          : 'border-zinc-700 text-zinc-400 hover:text-white'
                      }
                    >
                      {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

