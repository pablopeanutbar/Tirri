function Hero() {
  return (
    <section className="px-8 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">

          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
            Manage Projects
            <br />
            Without The Chaos
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            TaskPilot helps HR manage employees, assign work,
            track project progress, and keep every project organized
            from one simple dashboard.
          </p>

          <div className="mt-10 flex justify-center gap-4">

            <button className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition">
              Get Started
            </button>

            <button className="rounded-lg border border-gray-300 px-6 py-3 hover:bg-gray-100 transition">
              Learn More
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;