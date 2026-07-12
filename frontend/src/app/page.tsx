import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import WorkGrid from "@/components/WorkGrid";
import AboutCapabilities from "@/components/AboutCapabilities";
import NewsThinking from "@/components/NewsThinking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Marquee />
      <WorkGrid />
      <AboutCapabilities />
      <NewsThinking />
      <Footer />
    </main>
  );
}
