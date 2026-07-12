import React from 'react';
import Image from 'next/image';

interface NewsItem {
  id: number;
  date: string;
  title: string;
  image: string;
  alt: string;
}

export default function NewsThinking() {
  const newsItems: NewsItem[] = [
    {
      id: 1,
      date: "04.12.24",
      title: "The Intersection of Culture and Commerce in 2025",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpk2i4f33ceWxAshFzpn18dCe4aDrwxxbx24lLghuaAqHqFAzMhWn-3_v4ELLwYYKDtIv8P2CHGWb9I-0zi2hDreJQomr_lbHdsdU6ag25hj15apDZWODo5SnLguV5IIkm5URkG42CtFrR9wP8VkTkp7biku_oga1OADLZf1z702YcBdldB6yH30xcvKRWfe7Q0HTqIjOFEcGyzgGEBhClPxzhK5exjHlXuk5jbiv7jHZZHWHbPw_H2OQKZhW2P4JSYTgO7i_3-g",
      alt: "A high-contrast abstract digital artwork with overlapping translucent layers of black and blush pink."
    },
    {
      id: 2,
      date: "03.22.24",
      title: "Why Minimalism Still Wins the Web",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKMnpFHBiDdTdLpcXEcR2v9gZj5KDEdYmkK9o1erzw3TWq36vG5xPqJ8MiLJHlEkpQ03u19Z4WV2tl46JwJZDIBjwI25xCNko0sVbUSn2hJSQUS4Wb_7W7D_1msN-YnnwR4aipBkRz4hRsX2Lg7xRQduHY_EMK5FAYrukt0FnTac1F024PsknD644n828FAwkFVzEBbVFPADPMnBM8LWd0CGeAPCYkGFptbk7JpV8fx1QKF1l0fm42RAMcWMTuT0axpH2qqtpQeg",
      alt: "An extreme close-up of high-quality premium paper texture with a single sharp black line printed across it."
    },
    {
      id: 3,
      date: "02.15.24",
      title: "Studio_X Awarded Agency of the Year",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxfCjEQWyIMp8qSTWayj1_MyfL0YEhl8NUr-C7bJGRw482NEt5tgLqxUmt865eNgfg7uYKlob3o8qcY0QPkgX_82v1IR2iDFBM3-ZawoLbulNnSR2QU09fYE55War4OGjBpiiupcM_QkxTeWWIW75NFUz9oecgvyq8CIh5_-2yIzAThu7Uaz1mznfWINwh_-zogyKeM5r-OwdZhchx2DN2N9h5i5O8fFGL4hY-d_W3pRF0ZLScV7KvCNTQqEWpudM3bgyiEKtBSg",
      alt: "A minimalist architectural detail showing a sharp corner where two concrete walls meet under a clear sky."
    }
  ];

  return (
    <section className="px-margin-mobile md:px-margin-desktop py-section-gap bg-background" id="thinking">
      <div className="flex justify-between items-end mb-24">
        <h2 className="font-display-lg text-headline-lg-mobile md:text-display-lg uppercase">
          News / Thinking
        </h2>
        <a className="font-label-mono text-label-mono uppercase border-b-2 border-primary pb-1 group flex items-center gap-2" href="#">
          View all 
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">north_east</span>
        </a>
      </div>
      <div className="space-y-0">
        {newsItems.map((item, idx) => {
          const isLast = idx === newsItems.length - 1;
          return (
            <a 
              key={item.id} 
              className={`group block border-t-2 border-primary py-12 hover:bg-tertiary-fixed-dim transition-colors px-4 -mx-4 ${isLast ? 'border-b-2' : ''}`}
              href="#"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="flex items-start gap-12">
                  <span className="font-label-mono text-label-mono text-on-surface-variant min-w-[70px] pt-1">
                    {item.date}
                  </span>
                  <h3 className="font-headline-lg text-headline-lg-mobile md:text-[40px] uppercase max-w-2xl group-hover:translate-x-4 transition-transform duration-500">
                    {item.title}
                  </h3>
                </div>
                <div className="relative w-32 h-32 md:w-48 md:h-24 overflow-hidden hidden md:block shrink-0 bg-surface-container">
                  <Image 
                    src={item.image} 
                    alt={item.alt}
                    fill
                    sizes="192px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
