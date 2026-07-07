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
        <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-10 w-full">
          {/* Brand & Description */}
          <div className="space-y-3.5 max-w-xl">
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
            <p className="text-xs text-zinc-400 leading-relaxed">
              Enterprise Project Intelligence and Real-Time Workspace Vector Tracker. Streamline architectures, track commits, assign modules, and orchestrate delivery timelines in a unified, modern interface.
            </p>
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
            BUILT WITH REACT · FRAMER MOTION
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;