import { CLIPPED_CORNER_CLIP_PATH } from "../HeroSection/clipPath";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { Truck, Globe, Shield } from "lucide-react";

const VIDEO_URL = "/videos/336725.mp4";

const features = [
    { icon: Truck, title: "Fast Delivery", desc: "Same-day and next-day delivery across all major routes" },
    { icon: Globe, title: "Global Reach", desc: "Operating in 50+ countries with local expertise" },
    { icon: Shield, title: "Secure Handling", desc: "End-to-end tracking and insured shipments" },
];

const AboutSection: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation();

    return (
        <section id="about" className="relative bg-black font-['Rubik'] overflow-hidden">
            <div ref={ref} className="max-w-7xl mx-auto px-8 lg:px-16 py-24 lg:py-32">
                <div className="grid lg:grid-cols-[3fr_2fr] gap-12 items-center">
                    {/* Video side */}
                    <div
                        className={`relative rounded-2xl overflow-hidden ${isVisible ? "animate-fade-in-left" : "opacity-0"}`}
                    >
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            src={VIDEO_URL}
                            className="w-full aspect-4/3 object-cover rounded-2xl"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent rounded-2xl" />
                    </div>

                    {/* Content side */}
                    <div>
                        <p
                            className={`text-[#EE3F2C] text-sm uppercase tracking-widest mb-4 ${isVisible ? "animate-fade-in-right" : "opacity-0"}`}
                        >
                            About targo
                        </p>
                        <h2
                            className={`text-[32px] lg:text-[48px] uppercase font-bold tracking-[-0.04em] text-white mb-6 ${isVisible ? "animate-fade-in-right delay-100" : "opacity-0"}`}
                        >
                            Moving the World Forward
                        </h2>
                        <p
                            className={`text-gray-400 text-base leading-relaxed mb-10 ${isVisible ? "animate-fade-in-right delay-200" : "opacity-0"}`}
                        >
                            At targo, we believe logistics should be invisible. Our mission is to connect businesses
                            with seamless transport solutions that are fast, reliable, and built for the modern world.
                        </p>

                        <div className="space-y-6">
                            {features.map((f, i) => (
                                <div
                                    key={f.title}
                                    className={`flex items-start gap-4 ${isVisible ? `animate-fade-in-right delay-${(i + 3) * 100}` : "opacity-0"}`}
                                >
                                    <div
                                        className="shrink-0 w-12 h-12 bg-[#EE3F2C]/10 flex items-center justify-center"
                                        style={{ clipPath: CLIPPED_CORNER_CLIP_PATH }}
                                    >
                                        <f.icon size={20} className="text-[#EE3F2C]" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-sm mb-1">{f.title}</h3>
                                        <p className="text-gray-500 text-sm">{f.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
