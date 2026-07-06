import { motion } from "framer-motion";
import { features } from "../../../data/feature";
import { FiFolder, FiUsers, FiCheckSquare, FiTrendingUp } from "react-icons/fi";

const iconMap = {
  "📁": <FiFolder className="text-blue-600" size={24} />,
  "👥": <FiUsers className="text-blue-600" size={24} />,
  "✅": <FiCheckSquare className="text-blue-600" size={24} />,
  "📊": <FiTrendingUp className="text-blue-600" size={24} />,
};

function Features() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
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
    <section
      id="features"
      className="bg-slate-50/70 px-8 py-24 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">

        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Everything You Need
          </h2>

          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            Powerful tools to simplify project management
            for both workspace managers and team members.
          </p>
        </motion.div>

        <motion.div 
          className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ 
                y: -6,
                borderColor: "rgba(59, 130, 246, 0.4)",
                boxShadow: "0 12px 30px -10px rgba(59, 130, 246, 0.08)"
              }}
              className="rounded-2xl border border-slate-100 bg-white p-8 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                  {iconMap[feature.icon] || feature.icon}
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-800">
                  {feature.title}
                </h3>

                <p className="mt-3 text-slate-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}

        </motion.div>

      </div>
    </section>
  );
}

export default Features;