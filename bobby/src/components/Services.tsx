import React from 'react';
import { Laptop, ClipboardCheck, Disc, Cog, Timer, Wrench, Car, Truck } from 'lucide-react';

const services = [
  {
    title: "Suzuki Specialist Diagnostics",
    description: "Factory-trained Suzuki Master Technician with access to advanced diagnostic equipment for all Suzuki models.",
    icon: Laptop
  },
  {
    title: "Full Servicing & MOT Preparation",
    description: "Comprehensive vehicle servicing to manufacturer standards. We'll make sure your car is ready to pass its MOT.",
    icon: ClipboardCheck
  },
  {
    title: "Brake Repairs & Replacement",
    description: "Brake pads, discs, callipers, and fluid changes. Safety-critical work carried out to the highest standard.",
    icon: Disc
  },
  {
    title: "Clutch Replacement",
    description: "Complete clutch replacement including flywheel inspection. Quality parts and expert fitting.",
    icon: Cog
  },
  {
    title: "Timing Belt Replacement",
    description: "Don't risk engine damage. We replace timing belts and tensioners at the correct intervals.",
    icon: Timer
  },
  {
    title: "General Repairs & Maintenance",
    description: "From oil changes to engine repairs — no job too big or small. All makes and models welcome.",
    icon: Wrench
  },
  {
    title: "Accident Repair",
    description: "Bodywork and mechanical repairs following accidents. We'll get you back on the road.",
    icon: Car
  },
  {
    title: "Collection & Delivery",
    description: "Can't get to us? We'll collect your car from home or work and return it the same day where possible.",
    icon: Truck
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Our Services</h2>
          <div className="h-1 w-20 bg-[#E4002B] mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From routine maintenance to specialist repairs — we've got you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border-t-4 border-transparent hover:border-[#E4002B] group"
            >
              <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 text-[#E4002B] group-hover:bg-[#E4002B] group-hover:text-white transition-colors duration-300">
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
