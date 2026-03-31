import { useScrollAnimation } from "../../hooks/useScrollAnimation";

const VIDEO_URL = "/videos/338747.mp4";

const stats = [
  { value: "50+", label: "Countries" },
  { value: "12K", label: "Deliveries / Month" },
  { value: "99.8%", label: "On-Time Rate" },
  { value: "24/7", label: "Support" },
];

const StatsSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <section className="relative h-[70vh] min-h-[500px] font-['Rubik'] overflow-hidden flex items-center">
      <video autoPlay loop muted playsInline src={VIDEO_URL} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/70" />
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16 w-full">
        <p className={`text-[#EE3F2C] text-sm uppercase tracking-widest mb-4 text-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>By the Numbers</p>
        <h2 className={`text-3xl lg:text-5xl uppercase font-bold tracking-[-0.04em] text-white text-center mb-16 ${isVisible ? "animate-fade-in-up delay-100" : "opacity-0"}`}>Trusted Worldwide</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={s.label} className={`text-center ${isVisible ? `animate-count-up delay-${(i + 2) * 100}` : "opacity-0"}`}>
              <div className="text-[#EE3F2C] text-4xl lg:text-6xl font-bold mb-2">{s.value}</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
