import { motion } from "framer-motion";
import StepCard from "../../ui/StepCard/StepCard";
import { steps } from "../../../data/howItWorks";

function HowItWorks() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="about" className="px-8 py-24 bg-white relative overflow-hidden">
      <div className="mx-auto max-w-7xl">

        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            How tiRRi Works
          </h2>

          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            Get your workspace setup and projects rolling in four simple steps.
          </p>
        </motion.div>

        <motion.div 
          className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {steps.map((step) => (
            <motion.div 
              key={step.number} 
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="transition-transform duration-300"
            >
              <StepCard
                number={step.number}
                title={step.title}
                description={step.description}
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default HowItWorks;