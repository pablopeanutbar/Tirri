import Navbar from "../components/layout/Navbar/Navbar";
import Footer from "../components/layout/Footer/Footer";
import ParticleCanvas from "../components/ui/ParticleCanvas";

function MainLayout({ children }) {
  return (
    <div className="relative" style={{ background: "#0A0A0C" }}>
      {/* Full-page particle background */}
      <ParticleCanvas />

      {/* All content sits above */}
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  );
}

export default MainLayout;