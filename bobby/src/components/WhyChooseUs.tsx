import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import technicianBrakes from 'figma:asset/b007577e65225589e4279823ee85885d3a928fab.png';

const reasons = [
  {
    title: "Suzuki Expertise",
    description: "Factory-trained Master Technician with specialist diagnostic equipment"
  },
  {
    title: "All Makes Welcome",
    description: "Not just Suzuki — we service and repair all vehicle brands"
  },
  {
    title: "17+ Years Experience",
    description: "Nearly two decades of hands-on mechanical expertise"
  },
  {
    title: "Personal Service",
    description: "Deal directly with your mechanic, not a service desk"
  },
  {
    title: "Collection & Delivery",
    description: "We come to you — car collected and returned same day"
  },
  {
    title: "Fair Pricing",
    description: "Honest quotes with no hidden charges"
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-zinc-900 text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Content Column */}
          <div>
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose B W Motors?</h2>
              <div className="h-1 w-20 bg-[#E4002B]"></div>
            </div>

            <div className="space-y-8">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-[#E4002B] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-1">{reason.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <div className="relative h-full min-h-[400px] hidden lg:block">
             <div className="relative h-full w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800">
              <ImageWithFallback
                src={technicianBrakes}
                alt="Expert mechanical repairs on suspension and brakes"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <blockquote className="text-gray-200 italic border-l-2 border-[#E4002B] pl-4">
                  "I treat every car as if it were my own. Quality and safety are my top priorities."
                </blockquote>
                <p className="text-[#E4002B] font-bold mt-2 ml-4">- Bobby Watt</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
