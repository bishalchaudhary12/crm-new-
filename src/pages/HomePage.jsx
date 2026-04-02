/** @format */

import Navbar from "@/components/homePageComponents/Navbar";
import HeroSection from "@/components/homePageComponents/HeroSection";
import Features from "../components/homePageComponents/Features";
import DashboardPreview from "../components/homePageComponents/DashboardPreview";
import Testimonials from "../components/homePageComponents/Testimonials";
import Footer from "../components/homePageComponents/Footer";
const HomePage = () => {
  return (
    <div className="">
      <Navbar />
      <HeroSection />
      <Features />
      <DashboardPreview />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default HomePage;
