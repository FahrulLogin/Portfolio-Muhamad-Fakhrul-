'use client';

import React, { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b-2 border-primary">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-stack-md mx-auto">
        <a 
          className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary tracking-tighter uppercase" 
          href="#"
        >
          STUDIO_X
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <a className="font-body-md text-body-md uppercase tracking-widest text-primary font-bold border-b-2 border-primary transition-colors duration-300" href="#work">Work</a>
          <a className="font-body-md text-body-md uppercase tracking-widest text-on-surface-variant hover:text-tertiary-fixed-dim transition-colors duration-300" href="#about">About</a>
          <a className="font-body-md text-body-md uppercase tracking-widest text-on-surface-variant hover:text-tertiary-fixed-dim transition-colors duration-300" href="#thinking">Thinking</a>
          <a className="font-body-md text-body-md uppercase tracking-widest text-on-surface-variant hover:text-tertiary-fixed-dim transition-colors duration-300" href="#contact">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="bg-primary text-on-primary px-8 py-3 font-label-mono text-label-mono uppercase tracking-widest hover:bg-tertiary-fixed-dim hover:text-primary transition-all duration-300">
            Hire Me
          </button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden flex items-center p-2 text-primary focus:outline-none" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="material-symbols-outlined text-[28px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Links Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b-2 border-primary flex flex-col items-center gap-6 py-8 animate-in fade-in slide-in-from-top-4 duration-300">
          <a 
            className="font-body-md text-body-md uppercase tracking-widest text-primary font-bold transition-colors" 
            href="#work"
            onClick={() => setMobileMenuOpen(false)}
          >
            Work
          </a>
          <a 
            className="font-body-md text-body-md uppercase tracking-widest text-on-surface-variant hover:text-tertiary-fixed-dim transition-colors" 
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </a>
          <a 
            className="font-body-md text-body-md uppercase tracking-widest text-on-surface-variant hover:text-tertiary-fixed-dim transition-colors" 
            href="#thinking"
            onClick={() => setMobileMenuOpen(false)}
          >
            Thinking
          </a>
          <a 
            className="font-body-md text-body-md uppercase tracking-widest text-on-surface-variant hover:text-tertiary-fixed-dim transition-colors" 
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
