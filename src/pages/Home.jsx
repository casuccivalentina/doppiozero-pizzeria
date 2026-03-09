import Hero from "../components/Hero";
import Features from "../components/Features";
import Prenotazione from "../components/Prenotazione";
import FollowUs from "../components/FollowUs";
import LocationSection from "../components/LocationSection";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Prenotazione />
      <FollowUs />
      <LocationSection />
      <ContactSection />
    </>
  );
}