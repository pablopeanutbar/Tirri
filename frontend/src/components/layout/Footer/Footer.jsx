function Footer() {
  return (
    <footer
      id="contact"
      className="bg-slate-900 px-8 py-12 text-white"
    >
      <div className="mx-auto max-w-7xl">

        <div className="flex items-center gap-2">
          <img src="/tirri.png" alt="tiRRi Logo" className="h-10 w-auto object-contain bg-white rounded-lg p-1" />
          <h2 className="text-2xl font-extrabold text-blue-400">
            tiRRi
          </h2>
        </div>

        <p className="mt-4 max-w-md text-gray-300">
          A simple project management platform that helps HR
          assign tasks, manage employees, and track project
          progress.
        </p>

        <div className="mt-8 border-t border-slate-700 pt-6 text-sm text-gray-400">
          © 2026 tiRRi. Built with React, Node.js, Express, and MongoDB.
        </div>

      </div>
    </footer>
  );
}

export default Footer;