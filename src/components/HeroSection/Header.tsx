import { CLIPPED_CORNER_CLIP_PATH } from "./clipPath";

const NAV_LINKS = ["Home", "About", "Contact Us"];

const Header: React.FC = () => (
  <header className="absolute top-0 left-0 w-full z-20 flex justify-between items-center p-8 lg:p-16">
    {/* Logo */}
    <a href="#home" className="cursor-pointer">
      <svg
        width="120"
        height="32"
        viewBox="0 0 120 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="targo logo"
      >
        {/* Abstract symbol */}
        <circle cx="12" cy="16" r="6" fill="white" />
        <path
          d="M6 10 L18 10 L18 22 L6 22 Z"
          fill="none"
          stroke="white"
          strokeWidth="2"
        />
        {/* Wordmark */}
        <text
          x="30"
          y="22"
          fill="white"
          fontSize="20"
          fontWeight="bold"
          fontFamily="Rubik, sans-serif"
        >
          targo
        </text>
      </svg>
    </a>

    {/* Navigation Links */}
    <nav className="hidden lg:flex items-center gap-8">
      {NAV_LINKS.map((link) => (
        <a
          key={link}
          href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
          className="text-white text-sm"
        >
          {link}
        </a>
      ))}
    </nav>

    {/* Contact Button */}
    <a
      href="#contact-us"
      className="bg-[#EE3F2C] text-white text-sm px-5 py-2 cursor-pointer"
      style={{ clipPath: CLIPPED_CORNER_CLIP_PATH }}
    >
      Contact Us
    </a>
  </header>
);

export default Header;
