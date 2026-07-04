import StepCard from "../../ui/StepCard/StepCard";
import { steps } from "../../../data/howItWorks";
function HowItWorks() {
    return (
            <section className="px-8 py-20">

            <div className="mx-auto max-w-7xl">

            <div className="text-center">

            <h2 className="text-4xl font-bold">

            How TaskPilot Works

            </h2>

            <p className="mt-4 text-gray-600">

            Manage projects in four simple steps.

            </p>

            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {

            steps.map((step)=>(

            <StepCard

            key={step.number}

            number={step.number}

            title={step.title}

            description={step.description}

            />

            ))

            }

            </div>

            </div>

            </section>
    );
}

export default HowItWorks;