import React from 'react';

export default function Footer() {
  const socialLinks = [
    { name: "Instagram", href: "#" },
    { name: "LinkedIn", href: "#" },
    { name: "Twitter", href: "#" },
    { name: "Behance", href: "#" },
    { name: "Newsletter", href: "#", underline: true }
  ];

  return (
    <footer className="bg-primary text-on-primary w-full relative border-t-2 border-primary" id="contact">
      <div className="flex flex-col w-full px-margin-mobile md:px-margin-desktop py-section-gap gap-stack-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-start">
          <div className="md:col-span-6">
            <span className="font-display-xl text-[64px] sm:text-[84px] md:text-display-xl uppercase block mb-12 leading-none">
              STUDIO_X
            </span>
            <div className="space-y-4">
              <p className="font-body-lg text-body-lg max-w-sm text-on-primary/60">
                Have a project in mind? Let's connect and build something extraordinary together.
              </p>
              <a 
                className="font-headline-lg text-headline-lg-mobile md:text-headline-lg block hover:text-tertiary-fixed-dim transition-colors underline decoration-2 underline-offset-8 break-all" 
                href="mailto:hello@studiox.com"
              >
                hello@studiox.com
              </a>
            </div>
          </div>
          
          <div className="md:col-span-3 md:col-start-9 mt-12 md:mt-0">
            <h5 className="font-label-mono text-label-mono uppercase mb-8 opacity-50 tracking-widest">Connect</h5>
            <ul className="space-y-4">
              {socialLinks.map((link, idx) => (
                <li key={idx}>
                  <a 
                    className={`font-body-md text-body-md uppercase tracking-widest hover:text-tertiary-fixed transition-all duration-200 ${link.underline ? 'underline' : ''}`} 
                    href={link.href}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-on-primary/20 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-label-mono text-label-mono">©2026 STUDIO_X. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a className="font-label-mono text-label-mono uppercase hover:text-tertiary-fixed transition-colors" href="#">Privacy Policy</a>
            <a className="font-label-mono text-label-mono uppercase hover:text-tertiary-fixed transition-colors" href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
