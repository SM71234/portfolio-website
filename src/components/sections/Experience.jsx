import { motion } from "framer-motion";

const responsibilities = [
  "Managed CRM operations and user configurations",
  "Handled affiliate and IB commission operations",
  "Coordinated with development teams for platform improvements",
  "Managed DNS and domain-related configurations",
  "Provided technical support and issue resolution",
  "Assisted with trading platform administration",
  "Monitored operational workflows and reporting",
];

function Experience() {
  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-6 py-40"
    >
      <div className="text-center mb-20">
        <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
          Professional Journey
        </span>

        <h2 className="text-5xl font-bold mt-4 mb-6">
          Experience
        </h2>

        <p className="text-slate-400 max-w-3xl mx-auto text-lg">
          Real-world operational and technical experience
          supporting business-critical systems and workflows.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-white/5 border border-white/10 rounded-[32px] p-10 backdrop-blur-xl"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <div>
            <h3 className="text-3xl font-bold">
              Rotex IT Solutions
            </h3>

            <p className="text-cyan-400 mt-2">
              Technical Operations Executive
            </p>
          </div>

          <div className="px-5 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
            Jan 2026 - Present
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {responsibilities.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-4 rounded-2xl bg-white/5"
            >
              <span className="text-cyan-400 mt-1">✓</span>
              <span className="text-slate-300">
                {item}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Experience;