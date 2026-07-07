import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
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
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: isScrolled
          ? "rgba(10, 10, 12, 0.65)"
          : "transparent",
        backdropFilter: isScrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(12px)" : "none",
        borderBottom: isScrolled
          ? "1px solid rgba(255, 255, 255, 0.08)"
          : "1px solid transparent",
      }}
    >
      <div className="mx-auto max-w-[1200px] flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src="/tirri.png"
            alt="tiRRi Logo"
            className="h-8 w-auto object-contain rounded"
            style={{ background: "#18181B", border: "1px solid #27272A", padding: "2px" }}
          />
          <span
            className="text-lg font-semibold tracking-tight"
            style={{ color: "#FFFFFF" }}
          >
            tiRRi
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Platform", href: "#features" },
            { label: "Architecture", href: "#about" },
            { label: "Contact", href: "#contact" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: "#A1A1AA" }}
              onMouseEnter={(e) => (e.target.style.color = "#FFFFFF")}
              onMouseLeave={(e) => (e.target.style.color = "#A1A1AA")}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/signup"
            className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium transition-all duration-200"
            style={{
              color: "#A1A1AA",
              border: "1px solid #27272A",
              borderRadius: "8px",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#FFFFFF";
              e.currentTarget.style.borderColor = "#3f3f46";
              e.currentTarget.style.background = "#18181B";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#A1A1AA";
              e.currentTarget.style.borderColor = "#27272A";
              e.currentTarget.style.background = "transparent";
            }}
          >
            Create Workspace
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center px-5 py-2 text-sm font-semibold transition-all duration-200"
            style={{
              color: "#0A0A0C",
              background: "#FFFFFF",
              borderRadius: "8px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#e4e4e7";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#FFFFFF";
            }}
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;