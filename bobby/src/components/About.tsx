import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import technicianEngine from 'figma:asset/4359bf23251179768f52caf8a61224b50b3f7b84.png';

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <div className="relative order-2 lg:order-1">
            <div className="relative h-[400px] lg:h-[500px] w-full overflow-hidden rounded-xl shadow-2xl">
              <ImageWithFallback
                src={technicianEngine}
                alt="Bobby Watt - Master Technician working on an engine"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#E4002B] p-6 rounded-lg shadow-xl hidden md:block">
              <p className="text-white font-bold text-4xl">17+</p>
              <p className="text-white font-medium">Years Experience</p>
            </div>
          </div>

          {/* Content Column */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">About B W Motors</h2>
            <div className="h-1 w-20 bg-[#E4002B] mb-6"></div>
            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>
                B W Motors is run by <strong>Bobby Watt</strong>, a fully qualified Suzuki Master Technician 
                with over 17 years of experience in the motor trade.
              </p>
              <p>
                While specialising in Suzuki diagnostics and repairs, Bobby works on all makes and models 
                — from routine servicing to complex engine work. Based on the High Bangor Road in Donaghadee, 
                B W Motors offers a personal, reliable service to drivers across North Down.
              </p>
              <p>
                With collection and delivery available, getting your car serviced has never been easier.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-[#E4002B]">
                <h3 className="font-bold text-gray-900">Suzuki Expert</h3>
                <p className="text-sm text-gray-600">Factory-trained specialist</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-black">
                <h3 className="font-bold text-gray-900">Local & Trusted</h3>
                <p className="text-sm text-gray-600">Serving North Down</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
