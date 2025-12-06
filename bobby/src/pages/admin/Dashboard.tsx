import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { format, isToday, isTomorrow, parseISO } from 'date-fns';
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle, 
  AlertCircle,
  ChevronRight,
  Phone
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { AppointmentWithDetails } from '../../types/database';

interface DashboardStats {
  todayCount: number;
  tomorrowCount: number;
  weekCount: number;
  pendingCount: number;
}

export function Dashboard() {
  const [todaysAppointments, setTodaysAppointments] = useState<AppointmentWithDetails[]>([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState<AppointmentWithDetails[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    todayCount: 0,
    tomorrowCount: 0,
    weekCount: 0,
    pendingCount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const tomorrow = format(new Date(Date.now() + 86400000), 'yyyy-MM-dd');
    const weekEnd = format(new Date(Date.now() + 7 * 86400000), 'yyyy-MM-dd');

    // Fetch today's appointments
    const { data: todayData } = await supabase
      .from('appointments_with_details')
      .select('*')
      .eq('date', today)
      .neq('status', 'cancelled')
      .order('start_time');

    // Fetch upcoming appointments (next 7 days, excluding today)
    const { data: upcomingData } = await supabase
      .from('appointments_with_details')
      .select('*')
      .gt('date', today)
      .lte('date', weekEnd)
      .neq('status', 'cancelled')
      .order('date')
      .order('start_time')
      .limit(5);

    // Get counts
    const { count: tomorrowCount } = await supabase
      .from('appointments')
      .select('*', { count: 'exact', head: true })
      .eq('date', tomorrow)
      .neq('status', 'cancelled');

    const { count: weekCount } = await supabase
      .from('appointments')
      .select('*', { count: 'exact', head: true })
      .gte('date', today)
      .lte('date', weekEnd)
      .neq('status', 'cancelled');

    const { count: pendingCount } = await supabase
      .from('appointments')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending');

    setTodaysAppointments((todayData as AppointmentWithDetails[]) || []);
    setUpcomingAppointments((upcomingData as AppointmentWithDetails[]) || []);
    setStats({
      todayCount: todayData?.length || 0,
      tomorrowCount: tomorrowCount || 0,
      weekCount: weekCount || 0,
      pendingCount: pendingCount || 0,
    });
    setLoading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500/20 text-green-400';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400';
      case 'completed': return 'bg-blue-500/20 text-blue-400';
      case 'cancelled': return 'bg-red-500/20 text-red-400';
      case 'no_show': return 'bg-zinc-500/20 text-zinc-400';
      default: return 'bg-zinc-500/20 text-zinc-400';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#E4002B]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-zinc-400 mt-1">Welcome back. Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#E4002B]/20 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-[#E4002B]" />
            </div>
            <div>
              <p className="text-3xl font-bold text-white">{stats.todayCount}</p>
              <p className="text-sm text-zinc-400">Today</p>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-3xl font-bold text-white">{stats.tomorrowCount}</p>
              <p className="text-sm text-zinc-400">Tomorrow</p>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-3xl font-bold text-white">{stats.weekCount}</p>
              <p className="text-sm text-zinc-400">This Week</p>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-3xl font-bold text-white">{stats.pendingCount}</p>
              <p className="text-sm text-zinc-400">Pending</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Today's Appointments */}
        <div className="bg-zinc-900 rounded-xl border border-zinc-800">
          <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Today's Appointments</h2>
            <Link 
              to="/admin/appointments" 
              className="text-sm text-[#E4002B] hover:underline flex items-center gap-1"
            >
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          
          {todaysAppointments.length === 0 ? (
            <div className="p-8 text-center">
              <Calendar className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
              <p className="text-zinc-400">No appointments today</p>
            </div>
          ) : (
            <div className="divide-y divide-zinc-800">
              {todaysAppointments.map((apt) => (
                <div key={apt.id} className="p-4 hover:bg-zinc-800/50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg font-semibold text-white">
                          {apt.start_time.slice(0, 5)}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(apt.status)}`}>
                          {apt.status}
                        </span>
                      </div>
                      <p className="text-white font-medium">{apt.customer_name}</p>
                      <p className="text-sm text-zinc-400">{apt.service_name}</p>
                      {apt.vehicle_registration && (
                        <p className="text-sm text-zinc-500 mt-1">{apt.vehicle_registration}</p>
                      )}
                    </div>
                    <a 
                      href={`tel:${apt.customer_phone}`}
                      className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-zinc-900 rounded-xl border border-zinc-800">
          <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Upcoming</h2>
            <Link 
              to="/admin/appointments" 
              className="text-sm text-[#E4002B] hover:underline flex items-center gap-1"
            >
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          
          {upcomingAppointments.length === 0 ? (
            <div className="p-8 text-center">
              <Clock className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
              <p className="text-zinc-400">No upcoming appointments</p>
            </div>
          ) : (
            <div className="divide-y divide-zinc-800">
              {upcomingAppointments.map((apt) => (
                <div key={apt.id} className="p-4 hover:bg-zinc-800/50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-[#E4002B]">
                          {isTomorrow(parseISO(apt.date)) 
                            ? 'Tomorrow' 
                            : format(parseISO(apt.date), 'EEE, MMM d')}
                        </span>
                        <span className="text-sm text-zinc-500">
                          {apt.start_time.slice(0, 5)}
                        </span>
                      </div>
                      <p className="text-white font-medium">{apt.customer_name}</p>
                      <p className="text-sm text-zinc-400">{apt.service_name}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(apt.status)}`}>
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

