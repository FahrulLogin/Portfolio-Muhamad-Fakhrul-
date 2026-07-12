import React from 'react';

export default function AboutCapabilities() {
  const capabilities = [
    {
      num: "01",
      title: "Branding",
      desc: "We define brand identities that cut through the noise, combining strategic depth with visual excellence."
    },
    {
      num: "02",
      title: "Digital",
      desc: "Crafting high-end digital experiences, from award-winning websites to complex product ecosystems."
    },
    {
      num: "03",
      title: "Strategy",
      desc: "Turning cultural insights into business results through rigorous research and creative foresight."
    }
  ];

  return (
    <section className="bg-primary text-on-primary px-margin-mobile md:px-margin-desktop py-section-gap" id="about">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-start">
        <div className="md:col-span-5">
          <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg uppercase mb-12">
            STUDIO_X IS A GLOBAL BRANDING AND DESIGN AGENCY.
          </h2>
          <button className="border-2 border-on-primary px-10 py-4 font-label-mono text-label-mono uppercase hover:bg-tertiary-fixed-dim hover:text-primary transition-all duration-300">
            Learn More
          </button>
        </div>
        <div className="md:col-span-6 md:col-start-7 space-y-12">
          {capabilities.map((cap, idx) => (
            <div key={idx} className="border-t-2 border-on-primary pt-8 group cursor-default">
              <div className="flex justify-between items-center mb-6">
                <span className="font-label-mono text-label-mono opacity-50">{cap.num}</span>
                <h4 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase">
                  {cap.title}
                </h4>
              </div>
              <p className="font-body-md text-body-md text-on-primary/60 max-w-md group-hover:text-on-primary transition-colors duration-300">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
