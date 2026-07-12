'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <header className="relative min-h-screen flex items-end pt-32 overflow-hidden bg-primary text-on-primary">
      <div className="relative z-10 w-full px-margin-mobile md:px-margin-desktop pb-stack-lg md:pb-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-10 lg:col-span-8">
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display-xl text-[56px] sm:text-[76px] md:text-display-xl uppercase leading-none mb-12"
            >
              CREATIVE<br/>
              <span className="flex items-center gap-4 flex-wrap">
                DESIGNER 
                <span className="inline-block w-12 h-12 md:w-24 md:h-24 rounded-full bg-tertiary-fixed-dim animate-pulse"></span>
              </span>
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col md:flex-row items-start md:items-center gap-8"
            >
              <p className="font-body-lg text-body-lg max-w-xl text-on-primary/80">
                A global branding and digital design studio building products, services, and eCommerce experiences that turn cultural values into company value.
              </p>
              <button className="group relative flex items-center justify-center w-32 h-32 md:w-48 md:h-48 rounded-full border-2 border-on-primary hover:bg-on-primary transition-all duration-500 overflow-hidden shrink-0">
                <span className="font-label-mono text-label-mono text-on-primary group-hover:text-primary transition-colors z-10">WATCH REEL</span>
                <div className="absolute inset-0 bg-tertiary-fixed-dim scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full"></div>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 right-margin-desktop hidden md:block">
        <span className="font-label-mono text-label-mono uppercase tracking-[0.3em] rotate-90 origin-right inline-block">EST. 2010 — ∞</span>
      </div>
    </header>
  );
}
