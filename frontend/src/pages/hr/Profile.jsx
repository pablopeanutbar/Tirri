import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth } from "../../hooks";
import { FiUser, FiMail, FiShield, FiBriefcase } from "react-icons/fi";

function HRProfile() {
  const { user } = useAuth();

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "HR";

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-2xl">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Profile Details</h1>
          <p className="mt-1 text-sm text-slate-500">
            View your authenticated credentials and role clearances.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          {/* Header Banner */}
          <div className="h-32 bg-blue-600"></div>

          {/* User Details */}
          <div className="relative px-6 pb-6">
            {/* Avatar Circle */}
            <div className="absolute -top-12 left-6 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-blue-50 text-2xl font-extrabold text-blue-600 shadow-md">
              {initials}
            </div>

            <div className="pt-16 space-y-4">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">{user?.name || "Kartikeya"}</h2>
                <p className="text-sm font-semibold text-blue-600">{user?.designation || "HR Manager"}</p>
              </div>

              <div className="grid gap-4 border-t pt-6 text-sm text-slate-600">
                <div className="flex items-center gap-3.5">
                  <FiUser className="text-slate-400" size={18} />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Full Name</div>
                    <div className="font-semibold text-slate-800 mt-0.5">{user?.name}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <FiMail className="text-slate-400" size={18} />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Email Address</div>
                    <div className="font-semibold text-slate-800 mt-0.5">{user?.email}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <FiBriefcase className="text-slate-400" size={18} />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Designation</div>
                    <div className="font-semibold text-slate-800 mt-0.5">{user?.designation}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <FiShield className="text-slate-400" size={18} />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">System Role</div>
                    <div className="mt-0.5">
                      <span className="inline-flex rounded-full bg-blue-50 px-2 py-0.5 text-xs font-bold uppercase text-blue-700 border border-blue-100">
                        {user?.role}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default HRProfile;
