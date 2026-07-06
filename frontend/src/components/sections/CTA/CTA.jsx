import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="px-8 py-24 bg-slate-50/50 relative overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -z-10 h-72 w-72 rounded-full bg-blue-400/5 blur-[80px]"></div>
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 -z-10 h-72 w-72 rounded-full bg-indigo-400/5 blur-[80px]"></div>

      <div className="mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 px-8 py-16 text-center text-white shadow-xl shadow-blue-500/10 md:py-20 md:px-16"
        >
          {/* Radial light source on card background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent)] pointer-events-none"></div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl leading-tight">
              Ready to Organize Your Workspace?
            </h2>

            <p className="mx-auto text-lg text-blue-100 max-w-md">
              Start managing team workspaces, assignments, and milestones with tiRRi today.
            </p>

            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                to="/signup"
                className="inline-block rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-blue-600 shadow-md shadow-slate-900/10 transition hover:scale-[1.03] active:scale-[0.98] duration-200"
              >
                Create a Workspace
              </Link>
              <Link
                to="/login"
                className="inline-block rounded-xl border border-white/35 bg-white/10 backdrop-blur-xs px-8 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition hover:scale-[1.03] active:scale-[0.98] duration-200"
              >
                Login to Account
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CTA;