import Hero from "../components/Hero/Hero";
import Features from "../components/Features/Features";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import CTA from "../components/CTA/CTA";
import MainLayout from "../layouts/MainLayout";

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