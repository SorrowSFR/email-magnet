import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Solutions from "@/components/sections/Solutions";
import StatsBand from "@/components/sections/StatsBand";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import FinanceCta from "@/components/sections/FinanceCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Solutions />
      <StatsBand />
      <WhyChooseUs />
      <FinanceCta />
      <Testimonials />
    </>
  );
}
