import Hero from "../../components/sections/Hero/Hero";
import Features from "../../../components/sections/Features/Features";
import HowItWorks from "../../../components/sections/HowItWorks/HowItWorks";
import CTA from "../../../components/sections/CTA/CTA";
import MainLayout from "../../../layouts/MainLayout";

function Landing() {
  return (
    <MainLayout>
      <Hero />
      <Features />
      <HowItWorks />
      <CTA />
    </MainLayout>
  );
}

export default Landing;