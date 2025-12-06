import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import bwMotorsLogo from 'figma:asset/ca603670875f1a323fb3f19731cd2dfa9eaf52e7.png';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-zinc-950 text-gray-300 py-12 border-t border-zinc-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-36 w-36 relative">
                <ImageWithFallback 
                  src={bwMotorsLogo} 
                  alt="B W Motors Logo" 
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-none text-white">B W MOTORS</span>
                <span className="text-xs font-medium text-[#E4002B]">SUZUKI MASTER TECHNICIAN</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs mb-6">
              Expert vehicle repairs in Donaghadee. Factory-trained Suzuki Master Technician servicing all makes and models.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection('hero')} className="hover:text-[#E4002B] transition-colors text-sm">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-[#E4002B] transition-colors text-sm">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('booking')} className="hover:text-[#E4002B] transition-colors text-sm">
                  Book Appointment
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-[#E4002B] transition-colors text-sm">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#E4002B] shrink-0" />
                <a href="tel:07593921493" className="hover:text-white text-sm">07593 921493</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#E4002B] shrink-0" />
                <a href="mailto:info@bwmotors.co.uk" className="hover:text-white text-sm">info@bwmotors.co.uk</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E4002B] shrink-0" />
                <span className="text-sm">
                  75 High Bangor Road,<br />
                  Donaghadee, BT21 0PP
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-12 pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} B W Motors. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
