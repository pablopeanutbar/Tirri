import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Button from "../../ui/Buttons/Button";

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Premium easeOutExpo
      },
    },
  };

  const handleAnchorClick = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element && window.lenis) {
      window.lenis.scrollTo(element);
    } else if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden px-8 py-24 lg:py-32">
      {/* Premium Ambient Background Grid and Glow */}
      <div className="absolute inset-0 -z-10 bg-white bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-80"></div>
      
      {/* Subtle ambient light source */}
      <div className="absolute top-[-10%] left-[50%] -translate-x-[50%] -z-10 h-[350px] w-[500px] rounded-full bg-blue-400/10 blur-[100px]"></div>

      <div className="mx-auto max-w-7xl">
        <motion.div
          className="text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Animated Tech Tagline */}
          <motion.div
            variants={itemVariants}
            className="mx-auto mb-6 inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50/50 px-3.5 py-1 text-xs font-semibold text-blue-600 backdrop-blur-xs"
          >
            <span>✨</span> Introducing tiRRi 2.0 Workspaces
          </motion.div>

          <motion.h1
            className="text-5xl font-extrabold text-slate-900 leading-[1.15] tracking-tight sm:text-6xl"
            variants={itemVariants}
          >
            Manage Projects
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Without The Chaos
            </span>
          </motion.h1>

          <motion.p
            className="mx-auto mt-6 max-w-2xl text-lg text-slate-500 leading-relaxed"
            variants={itemVariants}
          >
            tiRRi helps HR manage employees, assign work, track project progress,
            and keep every team aligned from one simple, unified dashboard.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-4"
            variants={itemVariants}
          >
            <Link to="/signup">
              <Button size="lg" className="shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 hover:scale-[1.02] transition-transform duration-200">
                Get Started
              </Button>
            </Link>

            <a 
              href="#features"
              onClick={(e) => handleAnchorClick(e, "#features")}
            >
              <Button
                variant="outline"
                size="lg"
                className="hover:scale-[1.02] transition-transform duration-200"
              >
                Learn More
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;