import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function LocationContact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Find Us</h2>
          <div className="h-1 w-20 bg-[#E4002B] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex gap-4 items-start">
              <div className="bg-red-100 p-3 rounded-full text-[#E4002B]">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Address</h3>
                <p className="text-gray-600">
                  B W Motors<br />
                  75 High Bangor Road<br />
                  Donaghadee<br />
                  Co. Down<br />
                  BT21 0PP
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="bg-red-100 p-3 rounded-full text-[#E4002B]">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Phone</h3>
                <p className="text-gray-600 mb-1">Call or text us regarding your vehicle.</p>
                <a href="tel:07593921493" className="text-lg font-bold text-[#E4002B] hover:underline">
                  07593 921493
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="bg-red-100 p-3 rounded-full text-[#E4002B]">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Email</h3>
                <p className="text-gray-600 mb-1">Send us an enquiry anytime.</p>
                <a href="mailto:info@bwmotors.co.uk" className="text-lg font-medium text-gray-900 hover:text-[#E4002B] hover:underline">
                  info@bwmotors.co.uk
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="bg-red-100 p-3 rounded-full text-[#E4002B]">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Opening Hours</h3>
                <div className="grid grid-cols-2 gap-x-8 text-gray-600">
                  <span>Monday – Friday:</span>
                  <span className="font-medium text-gray-900">8:00am – 6:00pm</span>
                  <span>Saturday:</span>
                  <span className="font-medium text-gray-900">9:00am – 1:00pm</span>
                  <span>Sunday:</span>
                  <span className="font-medium text-red-500">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="h-[400px] w-full rounded-xl overflow-hidden shadow-lg border border-gray-200">
            <iframe 
              width="100%" 
              height="100%" 
              id="gmap_canvas" 
              src="https://maps.google.com/maps?q=75%20High%20Bangor%20Road%2C%20Donaghadee%2C%20BT21%200PP&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              frameBorder="0" 
              scrolling="no" 
              marginHeight={0} 
              marginWidth={0}
              title="Google Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
