import Navbar from "@/components/homePageComponents/Navbar";
import HeroSection from "@/components/homePageComponents/HeroSection";
const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Navbar />
      <HeroSection />

    </div>
  );
};

export default HomePage;