import AnimationLayout from "./components/layouts/AnimationLayout";

import AboutSection from "./sections/AboutSection";
import ContactSection from "./sections/ContactSection";
import ExperianceSection from "./sections/ExperianceSection";
import HeroSection from "./sections/HeroSection";
import ProjectSection from "./sections/ProjectSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import Footer from "./components/Footer/Footer";
import { Toaster } from "react-hot-toast";

export default function Home() {
  return (
    <AnimationLayout>
      <HeroSection />
      <AboutSection />
      <ProjectSection />
      <ExperianceSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <Toaster />
    </AnimationLayout>
  );
}
