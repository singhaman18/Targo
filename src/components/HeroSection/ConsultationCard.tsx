import { Phone } from "lucide-react";
import { CLIPPED_CORNER_CLIP_PATH } from "./clipPath";

const ConsultationCard: React.FC = () => (
    <div
        className="relative z-10 mt-auto self-start rounded-xl px-6 py-5"
        style={{
            backdropFilter: "blur(40px) saturate(180%)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            background:
                "linear-gradient(135deg, rgba(255, 255, 255, 0.08), transparent)",
            boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.1)",
        }}
    >
        <p className="text-white text-sm mb-4">Book a Free Consultation</p>

        <a
            href="#contact-us"
            className="flex items-center gap-2 bg-white text-gray-900 text-sm px-5 py-2 cursor-pointer"
            style={{ clipPath: CLIPPED_CORNER_CLIP_PATH }}
        >
            <Phone size={16} />
            Book a Call
        </a>
    </div>
);

export default ConsultationCard;
