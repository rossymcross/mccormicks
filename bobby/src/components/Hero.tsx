import React from 'react';
import { Button } from './ui/button';
import { Phone, Star, ChevronDown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import technicianTablet from 'figma:asset/b23b16d9b6ffa44821998f1977cd219df19484d6.png';

interface HeroProps {
  onBookClick?: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  const handleBookClick = () => {
    if (onBookClick) {
      onBookClick();
    }
  };

  return (
    <section id="hero" className="w-full bg-black text-white">
      {/* Mobile Layout (< md) */}
      <div className="md:hidden flex flex-col min-h-[calc(100vh-60px)]">
        {/* 2. Hero Image (approx 40vh) */}
        <div className="relative h-[35vh] w-full overflow-hidden bg-zinc-900">
          <ImageWithFallback
            src={technicianTablet}
            alt="Mechanic with diagnostic equipment"
            className="w-full h-full object-cover opacity-90"
          />
          {/* Dark gradient overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
        </div>

        {/* 3. Trust Bar */}
        <div className="w-full bg-[#1A1A1A] py-3 px-2 flex justify-center items-center gap-3 text-[13px] font-medium text-white border-b border-zinc-800">
            <div className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-[#E4002B] text-[#E4002B]" />
                <span>5.0 Rating</span>
            </div>
            <span className="text-zinc-600">•</span>
            <div className="flex items-center gap-1.5">
                 <span>17+ Years</span>
            </div>
            <span className="text-zinc-600">•</span>
            <div className="flex items-center gap-1.5">
                 <span>Suzuki Pro</span>
            </div>
        </div>

        {/* Content Below */}
        <div className="flex-1 flex flex-col px-5 pt-8 pb-10 text-center items-center">
            {/* 4. Headline */}
            <h1 className="text-[28px] leading-[1.15] font-bold text-white mb-4 max-w-xs mx-auto">
                Expert Car Repairs in Bangor
            </h1>

            {/* 5. Subheadline */}
            <p className="text-[16px] leading-normal text-[#CCCCCC] mb-8 max-w-xs mx-auto">
                All makes & models welcome.<br />
                Collection & delivery available.
            </p>

            {/* 6. Primary CTA */}
            <Button
                className="w-full max-w-sm bg-[#E4002B] hover:bg-[#c40025] text-white font-bold text-[17px] h-14 rounded-lg shadow-[0_4px_14px_rgba(228,0,43,0.3)] uppercase tracking-wide mb-5 transition-all active:scale-[0.98]"
                onClick={handleBookClick}
            >
                Book Your Appointment
            </Button>

            {/* 7. Secondary CTA */}
            <a 
              href="tel:07593921493" 
              className="text-[#CCCCCC] text-[15px] font-medium hover:text-white transition-colors flex items-center gap-2"
            >
                Or call now: <span className="underline underline-offset-4 decoration-zinc-600">07593 921493</span>
            </a>
            
            {/* 8. Scroll Indicator (Optional but nice filler) */}
            <div className="mt-auto pt-8 animate-bounce opacity-50">
                <ChevronDown className="w-6 h-6 text-white" />
            </div>
        </div>
      </div>

      {/* Desktop Layout (md+) */}
      <div className="hidden md:block container mx-auto px-4 py-24 lg:py-32">
        <div className="grid grid-cols-2 gap-16 items-center">
          {/* Content Left */}
          <div className="text-left">
            <div className="flex items-center gap-4 mb-6 text-sm font-medium text-gray-400">
                <div className="flex items-center gap-1"><Star className="w-4 h-4 text-[#E4002B] fill-[#E4002B]"/> 5.0 Rating</div>
                <div className="w-1 h-1 rounded-full bg-gray-600"></div>
                <div>17+ Years Experience</div>
                <div className="w-1 h-1 rounded-full bg-gray-600"></div>
                <div>Suzuki Specialist</div>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
              Expert Car Repairs <br />
              in <span className="text-[#E4002B]">Bangor</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
              All makes & models welcome. Collection & delivery available. 
              We provide dealer-level diagnostics and servicing without the dealer price tag.
            </p>

            <div className="flex flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-[#E4002B] hover:bg-[#c40025] text-white text-lg h-14 px-8 font-bold shadow-lg shadow-red-900/20"
                onClick={handleBookClick}
              >
                Book Your Appointment
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white/5 hover:bg-white/10 text-white border-zinc-800 text-lg h-14 px-8 backdrop-blur-sm transition-all"
                asChild
              >
                <a href="tel:07593921493">
                  <Phone className="mr-2 h-5 w-5" />
                  07593 921493
                </a>
              </Button>
            </div>
          </div>

          {/* Image Right */}
          <div className="relative">
            <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 bg-zinc-900">
              <ImageWithFallback
                src={technicianTablet}
                alt="Suzuki Master Technician performing diagnostics"
                className="w-full h-full object-cover"
              />
              {/* Desktop overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent pointer-events-none"></div>
            </div>
            
            {/* Decorative background element */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#E4002B]/10 blur-[120px] rounded-full opacity-60 pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
