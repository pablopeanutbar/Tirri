import { Link } from "react-router-dom";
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
            tiRRi helps HR manage employees, assign work,
            track project progress, and keep every project organized
            from one simple dashboard.
          </p>

          <div className="mt-10 flex justify-center gap-4">

            <Link to="/signup">
              <Button size="lg">
                Get Started
              </Button>
            </Link>

            <a href="#features">
              <Button
                variant="outline"
                size="lg"
              >
                Learn More
              </Button>
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;