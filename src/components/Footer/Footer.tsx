import { MapPin, Mail, Phone } from "lucide-react";

const VIDEO_URL = "/videos/106722-673786473.mp4";

const footerLinks = {
    Company: ["About Us", "Careers", "Press", "Blog"],
    Services: ["Road Freight", "Air Freight", "Ocean Freight", "Warehousing"],
    Support: ["Help Center", "Track Shipment", "API Docs", "Status"],
};

const Footer: React.FC = () => (
    <footer className="relative font-['Rubik'] overflow-hidden">
        <video autoPlay loop muted playsInline src={VIDEO_URL} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16 py-16">
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
                <div className="lg:col-span-2">
                    <a href="#home" className="inline-block cursor-pointer">
                        <svg width="100" height="28" viewBox="0 0 120 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-4">
                            <circle cx="12" cy="16" r="6" fill="white" />
                            <path d="M6 10 L18 10 L18 22 L6 22 Z" fill="none" stroke="white" strokeWidth="2" />
                            <text x="30" y="22" fill="white" fontSize="20" fontWeight="bold" fontFamily="Rubik, sans-serif">targo</text>
                        </svg>
                    </a>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">Moving the world forward with swift, simple, and reliable logistics solutions.</p>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-gray-400 text-sm"><MapPin size={14} /> 123 Logistics Ave, Rotterdam</div>
                        <div className="flex items-center gap-2 text-gray-400 text-sm"><Mail size={14} /> hello@targo.com</div>
                        <div className="flex items-center gap-2 text-gray-400 text-sm"><Phone size={14} /> +31 10 123 4567</div>
                    </div>
                </div>
                {Object.entries(footerLinks).map(([title, links]) => (
                    <div key={title}>
                        <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">{title}</h4>
                        <ul className="space-y-2">
                            {links.map((link) => (
                                <li key={link}><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">{link}</a></li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className="border-t border-white/20 mt-12 pt-8 text-center text-gray-500 text-xs">
                &copy; 2026 targo. All rights reserved.
            </div>
        </div>
    </footer>
);

export default Footer;
