import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection/AboutSection";
import ServicesSection from "./components/ServicesSection/ServicesSection";
import StatsSection from "./components/StatsSection/StatsSection";
import TestimonialsSection from "./components/TestimonialsSection/TestimonialsSection";
import CTASection from "./components/CTASection/CTASection";
import ContactSection from "./components/ContactSection/ContactSection";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <StatsSection />
        <TestimonialsSection />
        <CTASection />
        <ContactSection />
        <Footer />
        <ScrollToTop />
    </StrictMode>
);
