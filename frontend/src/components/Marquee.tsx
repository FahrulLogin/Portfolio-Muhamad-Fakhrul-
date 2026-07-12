import React from 'react';

export default function Marquee() {
  const items = [
    "Adweek Agency Spotlight",
    "Webby Awards 2024",
    "Awwwards SOTD",
    "FWA Site of the Month",
    "Adweek Agency Spotlight",
    "Webby Awards 2024"
  ];

  return (
    <section className="py-stack-lg bg-surface border-b-2 border-primary overflow-hidden">
      <div className="marquee">
        <div className="marquee-content py-4">
          {items.map((item, idx) => (
            <span 
              key={idx} 
              className="font-display-lg text-headline-lg-mobile md:text-display-lg uppercase mx-12 inline-block whitespace-nowrap"
            >
              {item}
            </span>
          ))}
          {/* Duplicate for infinite scrolling */}
          {items.map((item, idx) => (
            <span 
              key={`dup-${idx}`} 
              className="font-display-lg text-headline-lg-mobile md:text-display-lg uppercase mx-12 inline-block whitespace-nowrap"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
