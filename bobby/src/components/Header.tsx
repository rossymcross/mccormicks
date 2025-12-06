import React, { useState } from 'react';
import { Menu, Phone, X, Star, Clock, Wrench } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription, SheetClose } from './ui/sheet';
import { ImageWithFallback } from './figma/ImageWithFallback';
import bwMotorsLogo from 'figma:asset/ca603670875f1a323fb3f19731cd2dfa9eaf52e7.png';

interface HeaderProps {
  onBookClick?: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleBookClick = () => {
    setIsOpen(false);
    if (onBookClick) {
      setTimeout(() => onBookClick(), 250);
    }
  };

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
    }, 250); // Increased timeout slightly for smoother transition after full screen close
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black shadow-md">
      <div className="container mx-auto flex h-[60px] md:h-28 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
          <div className="h-14 w-14 md:h-36 md:w-36 relative">
            <ImageWithFallback 
              src={bwMotorsLogo} 
              alt="B W Motors Logo" 
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-sm md:text-xl font-bold leading-none tracking-tight text-white">B W MOTORS</span>
            <span className="hidden md:block text-xs font-medium text-[#E4002B]">SUZUKI MASTER TECHNICIAN</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('hero')} className="text-sm font-medium text-white hover:text-[#E4002B] transition-colors">
            Home
          </button>
          <button onClick={() => scrollToSection('about')} className="text-sm font-medium text-white hover:text-[#E4002B] transition-colors">
            About
          </button>
          <button onClick={() => scrollToSection('services')} className="text-sm font-medium text-white hover:text-[#E4002B] transition-colors">
            Services
          </button>
          <button onClick={() => scrollToSection('reviews')} className="text-sm font-medium text-white hover:text-[#E4002B] transition-colors">
            Reviews
          </button>
          <button onClick={() => scrollToSection('contact')} className="text-sm font-medium text-white hover:text-[#E4002B] transition-colors">
            Contact
          </button>
        </nav>

        {/* CTA - Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:07593921493" className="flex items-center gap-2 text-sm font-semibold text-white hover:text-[#E4002B]">
            <Phone className="h-4 w-4" />
            07593 921493
          </a>
          <Button 
            className="bg-[#E4002B] hover:bg-[#c40025] text-white"
            onClick={handleBookClick}
          >
            Book Now
          </Button>
        </div>

        {/* Mobile Right Section: Phone + Menu */}
        <div className="flex items-center gap-4 md:hidden">
            <a href="tel:07593921493" className="text-white hover:text-[#E4002B] flex items-center justify-center">
                <Phone className="h-5 w-5" />
            </a>
            
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-zinc-800 hover:text-white -mr-2">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent 
                side="right" 
                className="w-screen h-screen border-none bg-black text-white p-0 flex flex-col overflow-y-auto sm:max-w-none"
                style={{ maxWidth: '100vw' }} // Force full width
              >
                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Full screen navigation menu.
                </SheetDescription>
                
                {/* 1. Header Row */}
                <div className="flex items-center justify-between h-[60px] px-4 border-b border-zinc-800 bg-black sticky top-0 z-10">
                  <button 
                    onClick={() => setIsOpen(false)} 
                    className="text-white text-sm font-medium flex items-center gap-1"
                  >
                    {/* Optional Back Text or just Empty */}
                  </button>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-zinc-800 rounded-full h-11 w-11">
                      <X className="h-7 w-7" strokeWidth={1.5} />
                      <span className="sr-only">Close</span>
                    </Button>
                  </SheetClose>
                </div>

                <div className="flex flex-col px-6 pb-10 pt-6">
                  {/* 2. Primary Navigation Links */}
                  <nav className="flex flex-col gap-6 mb-8">
                    <button onClick={() => scrollToSection('hero')} className="text-3xl font-bold text-left text-white hover:text-[#E4002B] transition-colors">
                      Home
                    </button>
                    <button onClick={() => scrollToSection('services')} className="text-3xl font-bold text-left text-white hover:text-[#E4002B] transition-colors">
                      Services
                    </button>
                    <button onClick={() => scrollToSection('reviews')} className="text-3xl font-bold text-left text-white hover:text-[#E4002B] transition-colors">
                      Reviews
                    </button>
                    <button onClick={() => scrollToSection('about')} className="text-3xl font-bold text-left text-white hover:text-[#E4002B] transition-colors">
                      About
                    </button>
                    <button onClick={() => scrollToSection('contact')} className="text-3xl font-bold text-left text-white hover:text-[#E4002B] transition-colors">
                      Contact
                    </button>
                  </nav>

                  {/* 3. Divider Line */}
                  <div className="w-full h-px bg-[#333333] mb-8"></div>

                  {/* 4. Call-to-Action Block */}
                  <div className="bg-[#111111] rounded-xl p-6 mb-8">
                    <p className="text-sm text-gray-400 mb-4">Ready to book?</p>
                    <Button 
                      className="w-full bg-[#E4002B] hover:bg-[#c40025] text-white text-lg font-bold h-12 mb-6"
                      onClick={handleBookClick}
                    >
                      BOOK YOUR APPOINTMENT
                    </Button>
                    
                    <a href="tel:07593921493" className="flex items-center justify-center gap-3 text-white text-lg font-medium hover:text-[#E4002B] transition-colors">
                      <Phone className="h-5 w-5 text-[#E4002B]" />
                      Call: 07593 921493
                    </a>
                  </div>

                  {/* 5. Trust Bar / Business Info */}
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-3 text-gray-400">
                      <Star className="h-4 w-4 text-[#E4002B]" />
                      <span className="text-sm">5.0 Google Rating</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-400">
                      <Clock className="h-4 w-4 text-[#E4002B]" />
                      <span className="text-sm">17+ Years Experience</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-400">
                      <Wrench className="h-4 w-4 text-[#E4002B]" />
                      <span className="text-sm">Suzuki Master Technician</span>
                    </div>
                  </div>

                  {/* 6. Business Hours */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Opening Hours</h4>
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>Mon-Fri</span>
                      <span>8am - 6pm</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>Saturday</span>
                      <span>9am - 1pm</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>Sunday</span>
                      <span className="text-[#E4002B]">Closed</span>
                    </div>
                  </div>

                </div>
              </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
