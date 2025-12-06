import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { format, parseISO } from 'date-fns';
import { 
  Users, 
  Search, 
  Phone, 
  Mail, 
  Car,
  Calendar,
  X,
  ChevronRight
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import type { Customer, AppointmentWithDetails } from '../../types/database';

export function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerAppointments, setCustomerAppointments] = useState<AppointmentWithDetails[]>([]);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    const { data } = await supabase
      .from('customers')
      .select('*')
      .order('created_at', { ascending: false });

    setCustomers(data || []);
    setLoading(false);
  };

  const fetchCustomerAppointments = async (customerId: string) => {
    const { data } = await supabase
      .from('appointments_with_details')
      .select('*')
      .eq('customer_id', customerId)
      .order('date', { ascending: false })
      .order('start_time', { ascending: false });

    setCustomerAppointments((data as AppointmentWithDetails[]) || []);
  };

  const handleSelectCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    fetchCustomerAppointments(customer.id);
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    c.email?.toLowerCase().includes(search.toLowerCase()) ||
    c.vehicle_registration?.toLowerCase().includes(search.toLowerCase())
  );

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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#E4002B]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Customers</h1>
        <p className="text-zinc-400 mt-1">{customers.length} total customers</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, phone, email, or registration..."
          className="pl-10 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-400"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Customer List */}
        <div className="lg:col-span-2 bg-zinc-900 rounded-xl border border-zinc-800">
          {filteredCustomers.length === 0 ? (
            <div className="p-8 text-center">
              <Users className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
              <p className="text-zinc-400">
                {search ? 'No customers found' : 'No customers yet'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-zinc-800">
              {filteredCustomers.map((customer) => (
                <button
                  key={customer.id}
                  onClick={() => handleSelectCustomer(customer)}
                  className={`w-full p-4 text-left transition-colors ${
                    selectedCustomer?.id === customer.id 
                      ? 'bg-zinc-800' 
                      : 'hover:bg-zinc-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white">{customer.name}</p>
                      <div className="flex items-center gap-4 mt-1 text-sm text-zinc-400">
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {customer.phone}
                        </span>
                        {customer.vehicle_registration && (
                          <span className="flex items-center gap-1">
                            <Car className="w-3 h-3" />
                            {customer.vehicle_registration}
                          </span>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-zinc-600" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Customer Detail */}
        <div className="bg-zinc-900 rounded-xl border border-zinc-800">
          {selectedCustomer ? (
            <>
              <div className="p-4 border-b border-zinc-800 flex items-start justify-between">
                <h3 className="font-semibold text-white">Customer Details</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedCustomer(null)}
                  className="text-zinc-400 hover:text-white -mr-2"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="p-4 space-y-4">
                <div>
                  <p className="text-xl font-semibold text-white">{selectedCustomer.name}</p>
                  {selectedCustomer.is_verified && (
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                      Verified
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <a 
                    href={`tel:${selectedCustomer.phone}`}
                    className="flex items-center gap-2 text-zinc-400 hover:text-white"
                  >
                    <Phone className="w-4 h-4" />
                    {selectedCustomer.phone}
                  </a>
                  {selectedCustomer.email && (
                    <a 
                      href={`mailto:${selectedCustomer.email}`}
                      className="flex items-center gap-2 text-zinc-400 hover:text-white"
                    >
                      <Mail className="w-4 h-4" />
                      {selectedCustomer.email}
                    </a>
                  )}
                </div>

                {selectedCustomer.vehicle_registration && (
                  <div className="bg-zinc-800 rounded-lg p-3">
                    <p className="text-sm text-zinc-400 mb-1">Vehicle</p>
                    <p className="font-mono text-white">{selectedCustomer.vehicle_registration}</p>
                    {(selectedCustomer.vehicle_make || selectedCustomer.vehicle_model) && (
                      <p className="text-sm text-zinc-400 mt-1">
                        {selectedCustomer.vehicle_make} {selectedCustomer.vehicle_model}
                      </p>
                    )}
                  </div>
                )}

                {selectedCustomer.notes && (
                  <div className="bg-zinc-800 rounded-lg p-3">
                    <p className="text-sm text-zinc-400 mb-1">Notes</p>
                    <p className="text-white text-sm">{selectedCustomer.notes}</p>
                  </div>
                )}

                <div className="pt-4 border-t border-zinc-800">
                  <p className="text-sm font-medium text-zinc-400 mb-3">
                    Booking History ({customerAppointments.length})
                  </p>
                  {customerAppointments.length === 0 ? (
                    <p className="text-sm text-zinc-500">No appointments</p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {customerAppointments.map(apt => (
                        <div 
                          key={apt.id}
                          className="bg-zinc-800 rounded-lg p-3"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm text-white">
                              {format(parseISO(apt.date), 'MMM d, yyyy')}
                            </span>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusBadge(apt.status)}`}>
                              {apt.status}
                            </span>
                          </div>
                          <p className="text-sm text-zinc-400">
                            {apt.start_time.slice(0, 5)} - {apt.service_name}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="p-8 text-center">
              <Users className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
              <p className="text-zinc-400">Select a customer</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

