import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { Star } from "lucide-react";

const testimonials = [
    { name: "Sarah Mitchell", role: "Supply Chain Director", company: "NovaTech", text: "targo transformed our logistics pipeline. Deliveries that used to take a week now arrive in 48 hours." },
    { name: "James Chen", role: "Operations Manager", company: "BluePeak Industries", text: "The real-time tracking and 24/7 support give us complete peace of mind. Truly world-class service." },
    { name: "Elena Rodriguez", role: "CEO", company: "Meridian Exports", text: "We scaled to 30 new markets in one year thanks to targo's global freight network. Incredible partner." },
];

const TestimonialsSection: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation();
    return (
        <section className="relative bg-black font-['Rubik'] overflow-hidden">
            <div ref={ref} className="max-w-7xl mx-auto px-8 lg:px-16 py-24 lg:py-32">
                <p className={`text-[#EE3F2C] text-sm uppercase tracking-widest mb-4 text-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>Testimonials</p>
                <h2 className={`text-3xl lg:text-5xl uppercase font-bold tracking-[-0.04em] text-white text-center mb-16 ${isVisible ? "animate-fade-in-up delay-100" : "opacity-0"}`}>What Our Clients Say</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={t.name} className={`p-8 rounded-xl border border-white/10 bg-white/3 hover:bg-white/6 transition-all duration-300 ${isVisible ? `animate-fade-in-up delay-${(i + 2) * 100}` : "opacity-0"}`}
                            style={{ backdropFilter: "blur(20px) saturate(150%)", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.05)" }}>
                            <div className="flex gap-1 mb-4">{[...Array(5)].map((_, j) => <Star key={j} size={14} className="text-[#EE3F2C] fill-[#EE3F2C]" />)}</div>
                            <p className="text-gray-300 text-sm leading-relaxed mb-6">"{t.text}"</p>
                            <div>
                                <p className="text-white font-bold text-sm">{t.name}</p>
                                <p className="text-gray-500 text-xs">{t.role}, {t.company}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
