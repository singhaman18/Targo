import { CLIPPED_CORNER_CLIP_PATH } from "../HeroSection/clipPath";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const contactInfo = [
    { icon: Phone, label: "Call Us", value: "+31 10 123 4567" },
    { icon: Mail, label: "Email Us", value: "hello@targo.com" },
    { icon: MapPin, label: "Visit Us", value: "123 Logistics Ave, Rotterdam" },
];

const ContactSection: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation();
    return (
        <section id="contact-us" className="relative bg-[#0a0a0a] font-['Rubik'] overflow-hidden">
            <div ref={ref} className="max-w-7xl mx-auto px-8 lg:px-16 py-24 lg:py-32">
                <div className="text-center mb-16">
                    <p className={`text-[#EE3F2C] text-sm uppercase tracking-widest mb-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>Get in Touch</p>
                    <h2 className={`text-3xl lg:text-5xl uppercase font-bold tracking-[-0.04em] text-white ${isVisible ? "animate-fade-in-up delay-100" : "opacity-0"}`}>Contact Us</h2>
                </div>
                <div className="grid lg:grid-cols-[2fr_3fr] gap-12">
                    <div className={`space-y-8 ${isVisible ? "animate-fade-in-left delay-200" : "opacity-0"}`}>
                        <p className="text-gray-400 text-base leading-relaxed">Have a question or need a custom logistics solution? Reach out and our team will get back to you within 24 hours.</p>
                        {contactInfo.map((c) => (
                            <div key={c.label} className="flex items-start gap-4">
                                <div className="shrink-0 w-12 h-12 bg-[#EE3F2C]/10 flex items-center justify-center" style={{ clipPath: CLIPPED_CORNER_CLIP_PATH }}>
                                    <c.icon size={20} className="text-[#EE3F2C]" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-sm mb-1">{c.label}</h3>
                                    <p className="text-gray-500 text-sm">{c.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Form side */}
                    <div className={`${isVisible ? "animate-fade-in-right delay-300" : "opacity-0"}`}>
                        <form onSubmit={(e) => { e.preventDefault(); window.location.href = "#home"; }} className="rounded-xl border border-white/10 p-8 space-y-6" style={{ backdropFilter: "blur(20px) saturate(150%)", background: "linear-gradient(135deg, rgba(255,255,255,0.04), transparent)", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.05)" }}>
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2">First Name</label>
                                    <input type="text" placeholder="John" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 outline-none focus:border-[#EE3F2C]/50 transition-colors" />
                                </div>
                                <div>
                                    <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2">Last Name</label>
                                    <input type="text" placeholder="Doe" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 outline-none focus:border-[#EE3F2C]/50 transition-colors" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2">Email</label>
                                <input type="email" placeholder="john@company.com" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 outline-none focus:border-[#EE3F2C]/50 transition-colors" />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2">Subject</label>
                                <input type="text" placeholder="How can we help?" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 outline-none focus:border-[#EE3F2C]/50 transition-colors" />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2">Message</label>
                                <textarea rows={5} placeholder="Tell us about your logistics needs..." className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 outline-none focus:border-[#EE3F2C]/50 transition-colors resize-none" />
                            </div>
                            <button type="submit" className="flex items-center gap-2 bg-[#EE3F2C] text-white px-8 py-3 text-sm font-bold uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer" style={{ clipPath: CLIPPED_CORNER_CLIP_PATH }}>
                                <Send size={16} /> Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
