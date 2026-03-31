import { CLIPPED_CORNER_CLIP_PATH } from "./clipPath";

const HeroContent: React.FC = () => (
    <div className="relative z-10 flex flex-col items-start justify-start pt-[20vh]">
        <h1 className="text-[42px] lg:text-[64px] uppercase font-bold tracking-[-0.04em] text-white">
            Swift and Simple Transport
        </h1>

        <a
            href="#services"
            className="mt-6 bg-[#EE3F2C] text-white text-sm px-6 py-3 cursor-pointer"
            style={{ clipPath: CLIPPED_CORNER_CLIP_PATH }}
        >
            Get Started
        </a>
    </div>
);

export default HeroContent;
