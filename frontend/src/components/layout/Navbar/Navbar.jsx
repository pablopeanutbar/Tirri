import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4">

      <Link
        to="/"
        className="text-2xl font-bold text-blue-600"
      >
        TaskPilot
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