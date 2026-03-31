import { CLIPPED_CORNER_CLIP_PATH } from "../HeroSection/clipPath";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

const VIDEO_URL = "/videos/31405-386853472.mp4";

const CTASection: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation();
    return (
        <section className="relative h-[60vh] min-h-[400px] font-['Rubik'] overflow-hidden flex items-center justify-center">
            <video autoPlay loop muted playsInline src={VIDEO_URL} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60" />
            <div ref={ref} className="relative z-10 text-center px-8">
                <h2 className={`text-3xl lg:text-5xl uppercase font-bold tracking-[-0.04em] text-white mb-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>Ready to Move?</h2>
                <p className={`text-gray-300 text-base lg:text-lg mb-10 max-w-xl mx-auto ${isVisible ? "animate-fade-in-up delay-100" : "opacity-0"}`}>
                    Get a custom logistics plan tailored to your business. No commitments, just results.
                </p>
                <div className={`flex flex-col sm:flex-row gap-4 justify-center ${isVisible ? "animate-fade-in-up delay-200" : "opacity-0"}`}>
                    <a href="#contact-us" className="bg-[#EE3F2C] text-white px-8 py-4 text-sm font-bold uppercase tracking-wider animate-pulse-glow cursor-pointer" style={{ clipPath: CLIPPED_CORNER_CLIP_PATH }}>
                        Get a Free Quote
                    </a>
                    <a href="#contact-us" className="bg-white text-gray-900 px-8 py-4 text-sm font-bold uppercase tracking-wider cursor-pointer" style={{ clipPath: CLIPPED_CORNER_CLIP_PATH }}>
                        Contact Sales
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
