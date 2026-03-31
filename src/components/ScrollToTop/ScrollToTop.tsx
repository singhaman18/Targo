import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { CLIPPED_CORNER_CLIP_PATH } from "../HeroSection/clipPath";

const ScrollToTop: React.FC = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 400);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <a
            href="#home"
            className={`fixed bottom-8 right-8 z-50 w-12 h-12 bg-[#EE3F2C] text-white flex items-center justify-center cursor-pointer transition-all duration-300 hover:brightness-110 hover:scale-110 hover:shadow-[0_0_20px_rgba(238,63,44,0.5)] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
            style={{ clipPath: CLIPPED_CORNER_CLIP_PATH }}
            aria-label="Scroll to top"
        >
            <ArrowUp size={20} />
        </a>
    );
};

export default ScrollToTop;
