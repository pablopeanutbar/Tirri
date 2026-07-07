import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import { useAuth } from "../hooks";
import ParticleCanvas from "../components/ui/ParticleCanvas";
import AIChatButton from "../components/ui/AIChatButton/AIChatButton";

function DashboardLayout({ children }) {
  const { user } = useAuth();
  const role = user?.role || "hr";

  return (
    <div className="flex min-h-screen text-white relative" style={{ backgroundColor: "#0A0A0C" }}>
      {/* Interactive Background particles */}
      <ParticleCanvas />

      {/* AI Chatbot FAB */}
      <AIChatButton />

      {/* Sidebar & Content area positioned above background */}
      <div className="flex flex-1 relative z-10">
        <Sidebar role={role} />

        <div className="flex flex-1 flex-col overflow-hidden">
          <Topbar />

          <main className="flex-1 p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;