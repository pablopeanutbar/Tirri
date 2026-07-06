import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4">

      <Link
        to="/"
        className="flex items-center gap-2 text-2xl font-extrabold text-blue-600 tracking-wider hover:opacity-95 transition"
      >
        <img src="/tirri.png" alt="tiRRi Logo" className="h-9 w-auto object-contain bg-slate-50 border border-slate-100 rounded-lg p-0.5" />
        <span>tiRRi</span>
      </Link>

      <div className="flex gap-8">

        <a href="#features">Features</a>

        <a href="#about">About</a>

        <a href="#contact">Contact</a>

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
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 font-medium transition"
        >
          Login as Employee
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;