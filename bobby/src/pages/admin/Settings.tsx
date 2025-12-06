import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { 
  Settings as SettingsIcon, 
  Clock, 
  Wrench, 
  Calendar,
  Bell,
  MessageSquare,
  Save,
  Plus,
  Trash2,
  GripVertical
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import type { BusinessSettings, BusinessHours, Service, NotificationSetting, SmsSettings } from '../../types/database';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

type SettingsTab = 'general' | 'hours' | 'services' | 'notifications' | 'sms';

export function Settings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Data states
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [hours, setHours] = useState<BusinessHours[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [notifications, setNotifications] = useState<NotificationSetting[]>([]);
  const [smsSettings, setSmsSettings] = useState<SmsSettings | null>(null);

  useEffect(() => {
    fetchAllSettings();
  }, []);

  const fetchAllSettings = async () => {
    const [settingsRes, hoursRes, servicesRes, notificationsRes, smsRes] = await Promise.all([
      supabase.from('business_settings').select('*').single(),
      supabase.from('business_hours').select('*').order('day_of_week'),
      supabase.from('services').select('*').order('display_order'),
      supabase.from('notification_settings').select('*'),
      supabase.from('sms_settings').select('*').single(),
    ]);

    setSettings(settingsRes.data);
    setHours(hoursRes.data || []);
    setServices(servicesRes.data || []);
    setNotifications(notificationsRes.data || []);
    setSmsSettings(smsRes.data);
    setLoading(false);
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  // Save General Settings
  const saveGeneralSettings = async () => {
    if (!settings) return;
    setSaving(true);
    const { error } = await supabase
      .from('business_settings')
      .update({
        business_name: settings.business_name,
        min_booking_notice_hours: settings.min_booking_notice_hours,
        max_booking_advance_days: settings.max_booking_advance_days,
        slot_duration_minutes: settings.slot_duration_minutes,
        buffer_minutes: settings.buffer_minutes,
        require_vehicle_details: settings.require_vehicle_details,
        cancellation_notice_hours: settings.cancellation_notice_hours,
      })
      .eq('id', settings.id);
    
    setSaving(false);
    showMessage(error ? 'error' : 'success', error ? 'Failed to save' : 'Settings saved');
  };

  // Save Business Hours
  const saveBusinessHours = async () => {
    setSaving(true);
    for (const h of hours) {
      await supabase
        .from('business_hours')
        .update({
          is_open: h.is_open,
          open_time: h.open_time,
          close_time: h.close_time,
        })
        .eq('id', h.id);
    }
    setSaving(false);
    showMessage('success', 'Business hours saved');
  };

  // Services CRUD
  const addService = async () => {
    const { data } = await supabase
      .from('services')
      .insert({
        name: 'New Service',
        description: '',
        duration_minutes: 60,
        is_active: true,
        display_order: services.length,
      })
      .select()
      .single();
    
    if (data) {
      setServices([...services, data]);
    }
  };

  const updateService = async (id: string, updates: Partial<Service>) => {
    await supabase.from('services').update(updates).eq('id', id);
    setServices(services.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteService = async (id: string) => {
    await supabase.from('services').delete().eq('id', id);
    setServices(services.filter(s => s.id !== id));
  };

  // Save SMS Settings
  const saveSmsSettings = async () => {
    if (!smsSettings) return;
    setSaving(true);
    const { error } = await supabase
      .from('sms_settings')
      .update({
        account_sid: smsSettings.account_sid,
        auth_token: smsSettings.auth_token,
        from_number: smsSettings.from_number,
        is_active: smsSettings.is_active,
      })
      .eq('id', smsSettings.id);
    
    setSaving(false);
    showMessage(error ? 'error' : 'success', error ? 'Failed to save' : 'SMS settings saved');
  };

  // Save Notification Settings
  const saveNotificationSettings = async () => {
    setSaving(true);
    for (const n of notifications) {
      await supabase
        .from('notification_settings')
        .update({
          enabled: n.enabled,
          sms_enabled: n.sms_enabled,
          template: n.template,
          timing_hours: n.timing_hours,
        })
        .eq('id', n.id);
    }
    setSaving(false);
    showMessage('success', 'Notification settings saved');
  };

  const tabs = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'hours', label: 'Business Hours', icon: Clock },
    { id: 'services', label: 'Services', icon: Wrench },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'sms', label: 'SMS / Twilio', icon: MessageSquare },
  ];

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
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-zinc-400 mt-1">Configure your booking system</p>
      </div>

      {/* Message Toast */}
      {message && (
        <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-lg ${
          message.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white`}>
          {message.text}
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map(tab => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveTab(tab.id as SettingsTab)}
            className={activeTab === tab.id ? 'bg-[#E4002B]' : 'border-zinc-700 text-zinc-300'}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
          </Button>
        ))}
      </div>

      {/* General Settings */}
      {activeTab === 'general' && settings && (
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Business Name
              </label>
              <Input
                value={settings.business_name}
                onChange={(e) => setSettings({ ...settings, business_name: e.target.value })}
                className="bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Default Slot Duration (minutes)
              </label>
              <Input
                type="number"
                value={settings.slot_duration_minutes}
                onChange={(e) => setSettings({ ...settings, slot_duration_minutes: parseInt(e.target.value) })}
                className="bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Buffer Between Appointments (minutes)
              </label>
              <Input
                type="number"
                value={settings.buffer_minutes}
                onChange={(e) => setSettings({ ...settings, buffer_minutes: parseInt(e.target.value) })}
                className="bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Minimum Booking Notice (hours)
              </label>
              <Input
                type="number"
                value={settings.min_booking_notice_hours}
                onChange={(e) => setSettings({ ...settings, min_booking_notice_hours: parseInt(e.target.value) })}
                className="bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Maximum Advance Booking (days)
              </label>
              <Input
                type="number"
                value={settings.max_booking_advance_days}
                onChange={(e) => setSettings({ ...settings, max_booking_advance_days: parseInt(e.target.value) })}
                className="bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Cancellation Notice Required (hours)
              </label>
              <Input
                type="number"
                value={settings.cancellation_notice_hours}
                onChange={(e) => setSettings({ ...settings, cancellation_notice_hours: parseInt(e.target.value) })}
                className="bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="requireVehicle"
              checked={settings.require_vehicle_details}
              onChange={(e) => setSettings({ ...settings, require_vehicle_details: e.target.checked })}
              className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-[#E4002B]"
            />
            <label htmlFor="requireVehicle" className="text-zinc-300">
              Require vehicle details when booking
            </label>
          </div>

          <Button onClick={saveGeneralSettings} disabled={saving} className="bg-[#E4002B] hover:bg-[#c40025]">
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      )}

      {/* Business Hours */}
      {activeTab === 'hours' && (
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 space-y-4">
          {hours.map((h, idx) => (
            <div key={h.id} className="flex items-center gap-4 py-3 border-b border-zinc-800 last:border-0">
              <div className="w-24">
                <span className="text-white font-medium">{DAYS[h.day_of_week]}</span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={h.is_open}
                  onChange={(e) => {
                    const updated = [...hours];
                    updated[idx] = { ...h, is_open: e.target.checked };
                    setHours(updated);
                  }}
                  className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-[#E4002B]"
                />
                <span className="text-sm text-zinc-400">Open</span>
              </div>
              {h.is_open && (
                <>
                  <Input
                    type="time"
                    value={h.open_time || ''}
                    onChange={(e) => {
                      const updated = [...hours];
                      updated[idx] = { ...h, open_time: e.target.value };
                      setHours(updated);
                    }}
                    className="w-32 bg-zinc-800 border-zinc-700 text-white"
                  />
                  <span className="text-zinc-400">to</span>
                  <Input
                    type="time"
                    value={h.close_time || ''}
                    onChange={(e) => {
                      const updated = [...hours];
                      updated[idx] = { ...h, close_time: e.target.value };
                      setHours(updated);
                    }}
                    className="w-32 bg-zinc-800 border-zinc-700 text-white"
                  />
                </>
              )}
              {!h.is_open && (
                <span className="text-zinc-500">Closed</span>
              )}
            </div>
          ))}
          
          <Button onClick={saveBusinessHours} disabled={saving} className="bg-[#E4002B] hover:bg-[#c40025]">
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Hours'}
          </Button>
        </div>
      )}

      {/* Services */}
      {activeTab === 'services' && (
        <div className="space-y-4">
          <Button onClick={addService} className="bg-[#E4002B] hover:bg-[#c40025]">
            <Plus className="w-4 h-4 mr-2" />
            Add Service
          </Button>

          <div className="space-y-4">
            {services.map((service) => (
              <div key={service.id} className="bg-zinc-900 rounded-xl border border-zinc-800 p-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Service Name
                    </label>
                    <Input
                      value={service.name}
                      onChange={(e) => updateService(service.id, { name: e.target.value })}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Duration (minutes)
                    </label>
                    <Input
                      type="number"
                      value={service.duration_minutes}
                      onChange={(e) => updateService(service.id, { duration_minutes: parseInt(e.target.value) })}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Description
                    </label>
                    <Textarea
                      value={service.description || ''}
                      onChange={(e) => updateService(service.id, { description: e.target.value })}
                      className="bg-zinc-800 border-zinc-700 text-white resize-none"
                      rows={2}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-800">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={service.is_active}
                      onChange={(e) => updateService(service.id, { is_active: e.target.checked })}
                      className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-[#E4002B]"
                    />
                    <span className="text-sm text-zinc-400">Active (available for booking)</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteService(service.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notifications */}
      {activeTab === 'notifications' && (
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 space-y-6">
          {notifications.map((notif, idx) => (
            <div key={notif.id} className="pb-6 border-b border-zinc-800 last:border-0 last:pb-0">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-medium capitalize">
                  {notif.type.replace(/_/g, ' ')}
                </h3>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 text-sm text-zinc-400">
                    <input
                      type="checkbox"
                      checked={notif.enabled}
                      onChange={(e) => {
                        const updated = [...notifications];
                        updated[idx] = { ...notif, enabled: e.target.checked };
                        setNotifications(updated);
                      }}
                      className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-[#E4002B]"
                    />
                    Enabled
                  </label>
                  <label className="flex items-center gap-2 text-sm text-zinc-400">
                    <input
                      type="checkbox"
                      checked={notif.sms_enabled}
                      onChange={(e) => {
                        const updated = [...notifications];
                        updated[idx] = { ...notif, sms_enabled: e.target.checked };
                        setNotifications(updated);
                      }}
                      className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-[#E4002B]"
                    />
                    SMS
                  </label>
                </div>
              </div>
              <Textarea
                value={notif.template}
                onChange={(e) => {
                  const updated = [...notifications];
                  updated[idx] = { ...notif, template: e.target.value };
                  setNotifications(updated);
                }}
                className="bg-zinc-800 border-zinc-700 text-white resize-none"
                rows={3}
              />
              <p className="text-xs text-zinc-500 mt-2">
                Variables: {'{{name}}'}, {'{{phone}}'}, {'{{date}}'}, {'{{time}}'}, {'{{service}}'}
              </p>
            </div>
          ))}

          <Button onClick={saveNotificationSettings} disabled={saving} className="bg-[#E4002B] hover:bg-[#c40025]">
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Notifications'}
          </Button>
        </div>
      )}

      {/* SMS Settings */}
      {activeTab === 'sms' && smsSettings && (
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 space-y-6">
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
            <p className="text-yellow-400 text-sm">
              <strong>Note:</strong> You need a Twilio account to send SMS. Sign up at{' '}
              <a href="https://twilio.com" target="_blank" rel="noopener noreferrer" className="underline">
                twilio.com
              </a>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="smsActive"
              checked={smsSettings.is_active}
              onChange={(e) => setSmsSettings({ ...smsSettings, is_active: e.target.checked })}
              className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-[#E4002B]"
            />
            <label htmlFor="smsActive" className="text-zinc-300">
              Enable SMS notifications
            </label>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Twilio Account SID
              </label>
              <Input
                type="password"
                value={smsSettings.account_sid || ''}
                onChange={(e) => setSmsSettings({ ...smsSettings, account_sid: e.target.value })}
                placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                className="bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Twilio Auth Token
              </label>
              <Input
                type="password"
                value={smsSettings.auth_token || ''}
                onChange={(e) => setSmsSettings({ ...smsSettings, auth_token: e.target.value })}
                placeholder="••••••••••••••••••••••••"
                className="bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                From Phone Number
              </label>
              <Input
                value={smsSettings.from_number || ''}
                onChange={(e) => setSmsSettings({ ...smsSettings, from_number: e.target.value })}
                placeholder="+447xxxxxxxxx"
                className="bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
          </div>

          <Button onClick={saveSmsSettings} disabled={saving} className="bg-[#E4002B] hover:bg-[#c40025]">
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save SMS Settings'}
          </Button>
        </div>
      )}
    </div>
  );
}

