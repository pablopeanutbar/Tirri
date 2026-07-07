import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      id="contact"
      className="relative"
      style={{ background: "transparent", padding: "48px 0 32px" }}
    >
      {/* Top divider */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: "1px", background: "#27272A" }}
      />

      <div className="mx-auto max-w-[1200px] px-6">
        {/* Main row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 mb-10">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <img
              src="/tirri.png"
              alt="tiRRi Logo"
              className="h-7 w-auto object-contain rounded"
              style={{
                background: "#18181B",
                border: "1px solid #27272A",
                padding: "2px",
              }}
            />
            <span className="text-base font-semibold" style={{ color: "#FFFFFF" }}>
              tiRRi
            </span>
          </div>

          {/* Navigation — only Contacts + Pricing */}
          <div className="flex items-center gap-6">
            <a
              href="#contact"
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: "#A1A1AA" }}
              onMouseEnter={(e) => (e.target.style.color = "#FFFFFF")}
              onMouseLeave={(e) => (e.target.style.color = "#A1A1AA")}
            >
              Contacts
            </a>
            <Link
              to="/login"
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: "#A1A1AA" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#A1A1AA")}
            >
              Pricing
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6"
          style={{ borderTop: "1px solid #27272A" }}
        >
          <span className="font-mono-label" style={{ color: "#71717A", fontSize: "10px" }}>
            © 2026 TIRRI SYSTEMS. ALL RIGHTS RESERVED.
          </span>
          <span className="font-mono-label" style={{ color: "#3f3f46", fontSize: "10px" }}>
            BUILT WITH REACT · TAILWIND v4 · FRAMER MOTION
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;