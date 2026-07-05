import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import { useAuth } from "../hooks";

function DashboardLayout({ children }) {
  const { user } = useAuth();
  const role = user?.role || "hr";

  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar role={role} />

      <div className="flex flex-1 flex-col">

        <Topbar />

        <main className="flex-1 p-8">
          {children}
        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;