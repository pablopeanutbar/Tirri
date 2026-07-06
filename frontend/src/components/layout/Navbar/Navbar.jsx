import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAnchorClick = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element && window.lenis) {
      window.lenis.scrollTo(element);
    } else if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`sticky top-0 z-50 flex items-center justify-between px-8 py-4 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm"
          : "bg-white border-b border-transparent"
      }`}
    >

      <Link
        to="/"
        className="flex items-center gap-2 text-2xl font-extrabold text-blue-600 tracking-wider hover:opacity-95 transition"
      >
        <img src="/tirri.png" alt="tiRRi Logo" className="h-9 w-auto object-contain bg-slate-50 border border-slate-100 rounded-lg p-0.5" />
        <span>tiRRi</span>
      </Link>

      <div className="flex gap-8 text-sm font-medium text-slate-600">
        <a 
          href="#features" 
          onClick={(e) => handleAnchorClick(e, "#features")}
          className="hover:text-blue-600 transition"
        >
          Features
        </a>
        <a 
          href="#about" 
          onClick={(e) => handleAnchorClick(e, "#about")}
          className="hover:text-blue-600 transition"
        >
          About
        </a>
        <a 
          href="#contact" 
          onClick={(e) => handleAnchorClick(e, "#contact")}
          className="hover:text-blue-600 transition"
        >
          Contact
        </a>
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/signup"
          className="rounded-lg border border-blue-600 px-4 py-2 text-blue-600 hover:bg-blue-50 font-medium transition"
        >
          Create Workspace
        </Link>
        <Link
          to="/login"
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 font-medium transition"
        >
          Login
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;