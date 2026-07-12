'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  alt: string;
}

const STATIC_PROJECTS: Project[] = [
  {
    id: 1,
    title: "VELO / PERFORMANCE",
    category: "E-commerce / Branding",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDclxhusrsVs1Q29ZpHZ_Yg9Dp4FIl7u9-_qvNoB3ybQPKvVjygBXRlV3gG2zQYLd74taj_Jvq2FAoMpub1gepC20awV5fHcbGrUsAScLnavONrefa9SnhOKZzmfYGCxDkW7bm6jnBNYUGoeR8pRX1Gtp1LDyeIec1qF4Ryd0jQeBLmIrYKmpw-Ma3vtYO54mw8z8QqC7vEqDp-C86kWw7qcuA1J4nCFu-gY401bC8MLxgHg0rfHmswsGloDY6HBOoIwut_OPIGDw",
    alt: "A striking minimalist product photography shot of a sleek black mountain bike against a stark white background."
  },
  {
    id: 2,
    title: "MUSE / EDITORIAL",
    category: "Digital Design / Content",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCJoVzgc8Th801YPR92_y7fl-ppC-0hMU8krszups9t-2NUwStzjTKwefVA25BObO7kbvQteP3s6x9dGVxXhVsaAHMan6S-DCYbnK1K1oq3WPqbdknb_ggTcHZId3wNAYJk_AB0Y8vn2PBx743y6GITg2PPV7laij7BSta5ctlY2nnVV26JSDxJP8l1AB0wS8CD7tz8bgtCJCCX675xGIVRLffh0FnmBJ5QmthGeuwREaK3HNil7U6ZUerXcFwgqnKSflSmVjoSw",
    alt: "An artistic high-fashion editorial portrait of a model in a vibrant red outfit against a textured grey urban wall."
  },
  {
    id: 3,
    title: "AXIS / ARCHITECTURE",
    category: "Visual Identity / Web",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBS4rtUTAF4D59-3JhWv3dT7HGUsxdZvSIL75nt7qMwHYzEq--bnShMI-uA4Jycfv-78N64ANRSGFZSLHbxNlgFoZHP2nZxlfRTlTx4o8JDcxxt1rQlx4F6bQNS-epPvbAMA74VAn31GCIVaTdKW_wQaKmbb3ThMUCvPcGhBcPQTl_AhKSnuERNKsUfywHivl8X9kGMTwDIxW2Q_zSXSUoQxCN1IIPQNIopfaPLoHaK26kdNs8CCRJJNgJ35c3YzWm0M7dC2baUZw",
    alt: "A wide-angle landscape photograph of a solitary modern architectural structure sitting on a rugged, dark coastline."
  }
];

export default function WorkGrid() {
  const [projects, setProjects] = useState<Project[]>(STATIC_PROJECTS);

  useEffect(() => {
    // Attempt to fetch dynamically from backend API in development
    const apiURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    fetch(`${apiURL}/api/projects`)
      .then((res) => {
        if (!res.ok) throw new Error("API failed");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch((err) => {
        console.log("Using static project fallback data (Backend server offline).", err.message);
      });
  }, []);

  return (
    <section className="px-margin-mobile md:px-margin-desktop py-section-gap bg-background" id="work">
      <div className="flex justify-between items-end mb-24">
        <div>
          <h2 className="font-display-lg text-headline-lg-mobile md:text-display-lg uppercase mb-4">Featured Work</h2>
          <div className="w-24 h-1 bg-primary"></div>
        </div>
        <a className="font-label-mono text-label-mono uppercase border-b border-primary pb-1 hover:text-tertiary-fixed-dim transition-colors" href="#">
          See all projects
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {projects.map((project, index) => {
          // Add staggering for the second item
          const isStaggered = index === 1;
          return (
            <div 
              key={project.id} 
              className={`group cursor-pointer ${isStaggered ? 'md:mt-24' : ''}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-8 bg-surface-container">
                <Image 
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority={index === 0}
                  unoptimized // avoid next.js resizing errors on external unconfigured loaders if any, although remotePatterns is active
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500"></div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-headline-lg text-headline-lg-mobile md:text-[24px] uppercase mb-2">
                    {project.title}
                  </h3>
                  <p className="font-label-mono text-label-mono text-on-surface-variant uppercase">
                    {project.category}
                  </p>
                </div>
                <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">
                  arrow_forward
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
