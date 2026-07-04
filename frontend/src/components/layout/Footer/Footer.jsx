function Footer() {
  return (
    <footer
      id="contact"
      className="bg-slate-900 px-8 py-12 text-white"
    >
      <div className="mx-auto max-w-7xl">

        <h2 className="text-2xl font-bold text-blue-400">
          TaskPilot
        </h2>

        <p className="mt-4 max-w-md text-gray-300">
          A simple project management platform that helps HR
          assign tasks, manage employees, and track project
          progress.
        </p>

        <div className="mt-8 border-t border-slate-700 pt-6 text-sm text-gray-400">
          © 2026 TaskPilot. Built with React, Node.js, Express, and MongoDB.
        </div>

      </div>
    </footer>
  );
}

export default Footer;