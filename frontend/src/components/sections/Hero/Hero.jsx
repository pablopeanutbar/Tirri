import Button from "../../ui/Buttons/Button";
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

            <Button size="lg">

              Get Started

            </Button>

            <Button
              variant="outline"
              size="lg"
              >

              Learn More

            </Button>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;