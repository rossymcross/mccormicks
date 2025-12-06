import React from 'react';
import { Button } from './ui/button';
import { Calendar, Clock, Phone, CheckCircle } from 'lucide-react';

interface BookingFormProps {
  onBookClick?: () => void;
}

export function BookingForm({ onBookClick }: BookingFormProps) {
  return (
    <section id="booking" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Book an Appointment</h2>
          <div className="h-1 w-20 bg-[#E4002B] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready to get your car serviced? Book online in just a few clicks, or give us a call.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Left Side - Book Online */}
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#E4002B]/10 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-[#E4002B]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Book Online</h3>
                  <p className="text-sm text-gray-500">Quick & easy booking</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Choose your service type</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Pick a date & time that suits you</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Confirm with your phone number</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Receive instant confirmation</span>
                </div>
              </div>

              <Button 
                onClick={onBookClick}
                className="w-full bg-[#E4002B] hover:bg-[#c40025] text-white h-14 text-lg font-semibold"
              >
                Book Your Appointment
              </Button>
            </div>

            {/* Right Side - Call Us */}
            <div className="bg-zinc-900 p-8 md:p-10 text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-[#E4002B]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Prefer to Call?</h3>
                  <p className="text-sm text-zinc-400">We're here to help</p>
                </div>
              </div>

              <p className="text-zinc-300 mb-8">
                If you'd prefer to speak to us directly, or have any questions about your vehicle, 
                give Bobby a call. We're happy to discuss your requirements and provide advice.
              </p>

              <a 
                href="tel:07593921493"
                className="block w-full bg-white text-zinc-900 hover:bg-zinc-100 transition-colors rounded-lg h-14 text-lg font-semibold flex items-center justify-center gap-3"
              >
                <Phone className="w-5 h-5" />
                07593 921493
              </a>

              <div className="mt-8 pt-8 border-t border-zinc-800">
                <div className="flex items-center gap-2 text-sm text-zinc-400 mb-2">
                  <Clock className="w-4 h-4" />
                  Opening Hours
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Mon - Fri</span>
                    <span className="text-white">8:00am - 6:00pm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Saturday</span>
                    <span className="text-white">9:00am - 1:00pm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Sunday</span>
                    <span className="text-[#E4002B]">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
