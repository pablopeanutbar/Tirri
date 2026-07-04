import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="bg-blue-600 px-8 py-20 text-center text-white">
      <div className="mx-auto max-w-4xl">

        <h2 className="text-4xl font-bold">
          Ready to Organize Your Team?
        </h2>

        <p className="mt-4 text-lg text-blue-100">
          Start managing projects and employees with TaskPilot today.
        </p>

        <Link
          to="/login"
          className="mt-8 inline-block rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 transition hover:scale-105"
        >
          Login to Continue
        </Link>

      </div>
    </section>
  );
}

export default CTA;