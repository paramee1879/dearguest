import { Hero } from "@/components/landing/Hero";
import { OccasionCards } from "@/components/landing/OccasionCards";
import { Process } from "@/components/landing/Process";
import { Designs } from "@/components/landing/Designs";
import { SampleInvitation } from "@/components/landing/SampleInvitation";
import { Packages } from "@/components/landing/Packages";
import { Faq } from "@/components/landing/Faq";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { BottomNav } from "@/components/landing/BottomNav";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <Hero />
        <OccasionCards />
        <Process />
        <Designs />
        <SampleInvitation />
        <Packages />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}
