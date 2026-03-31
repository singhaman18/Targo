import { CLIPPED_CORNER_CLIP_PATH } from "../HeroSection/clipPath";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { Package, Plane, Ship, Warehouse, ArrowRight } from "lucide-react";

const services = [
    {
        icon: Package,
        title: "Road Freight",
        desc: "Reliable ground transport with real-time tracking across continental routes.",
    },
    {
        icon: Plane,
        title: "Air Freight",
        desc: "Express air cargo solutions for time-critical shipments worldwide.",
    },
    {
        icon: Ship,
        title: "Ocean Freight",
        desc: "Cost-effective sea freight for large-volume international shipping.",
    },
    {
        icon: Warehouse,
        title: "Warehousing",
        desc: "Secure storage and distribution centers strategically located globally.",
    },
];

const ServicesSection: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation();

    return (
        <section id="services" className="relative bg-[#0a0a0a] font-['Rubik'] overflow-hidden">
            <div ref={ref} className="max-w-7xl mx-auto px-8 lg:px-16 py-24 lg:py-32">
                <div className="text-center mb-16">
                    <p
                        className={`text-[#EE3F2C] text-sm uppercase tracking-widest mb-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
                    >
                        Our Services
                    </p>
                    <h2
                        className={`text-[32px] lg:text-[48px] uppercase font-bold tracking-[-0.04em] text-white ${isVisible ? "animate-fade-in-up delay-100" : "opacity-0"}`}
                    >
                        What We Deliver
                    </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((s, i) => (
                        <div
                            key={s.title}
                            className={`group relative p-6 border border-white/10 rounded-xl bg-white/3 hover:bg-white/6 transition-all duration-300 hover:-translate-y-1 ${isVisible ? `animate-fade-in-up delay-${(i + 2) * 100}` : "opacity-0"}`}
                        >
                            <div
                                className="w-14 h-14 bg-[#EE3F2C]/10 flex items-center justify-center mb-5 group-hover:bg-[#EE3F2C]/20 transition-colors"
                                style={{ clipPath: CLIPPED_CORNER_CLIP_PATH }}
                            >
                                <s.icon size={24} className="text-[#EE3F2C]" />
                            </div>
                            <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                            <a href="#home" className="flex items-center gap-2 text-[#EE3F2C] text-sm font-medium group-hover:gap-3 transition-all cursor-pointer">
                                Learn More <ArrowRight size={14} />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
