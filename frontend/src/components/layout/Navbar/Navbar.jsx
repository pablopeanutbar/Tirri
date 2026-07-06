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

      <Link
        to="/login"
        className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
      >
        Login
      </Link>

    </nav>
  );
}

export default Navbar;