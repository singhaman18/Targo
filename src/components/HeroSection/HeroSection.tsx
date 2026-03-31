import VideoBackground from "./VideoBackground";
import Header from "./Header";
import HeroContent from "./HeroContent";
import ConsultationCard from "./ConsultationCard";

const HeroSection: React.FC = () => (
    <section id="home" className="w-full h-screen bg-black overflow-hidden relative flex flex-col p-8 lg:p-16 font-['Rubik']">
        <VideoBackground />
        <Header />
        <HeroContent />
        <ConsultationCard />
    </section>
);

export default HeroSection;
