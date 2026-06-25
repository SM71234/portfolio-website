import { motion } from "framer-motion";

const reasons = [
  {
    number: "🚀",
    title: "Projects Built",
    description:
      "Built full-stack applications including Auto Sarthi, DocManager, Jarvis and My Very Own ChatGPT.",
  },
  {
    number: "💻",
    title: "Full Stack Development",
    description:
      "Comfortable working across frontend, backend, APIs, databases and deployment workflows.",
  },
  {
    number: "💼",
    title: "Industry Experience",
    description:
      "Working as a Technical Operations Executive at Rotex IT Solutions with real-world business exposure.",
  },
  {
    number: "📈",
    title: "Business & Operations Understanding",
    description:
      "Combining technical expertise with real-world business operations experience gained at Rotex IT Solutions, enabling me to understand both technology and business requirements.",
  },
];

function WhyHireMe() {
  return (
    <section
      id="why-hire-me"
      className="max-w-7xl mx-auto px-6 py-40"
    >
      <div className="text-center mb-20">
        <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
          Why Choose Me
        </span>

        <h2 className="text-5xl font-bold mt-4 mb-6">
          Why Hire Me?
        </h2>

        <p className="text-slate-400 max-w-3xl mx-auto text-lg">
          I combine technical knowledge, practical experience,
          product thinking and design awareness to build modern
          digital solutions.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {reasons.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{
              y: -10,
              scale: 1.02,
            }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
          >
            <h3 className="text-5xl font-black text-cyan-400 mb-6">
              {item.number}
            </h3>

            <h4 className="text-xl font-bold mb-4">
              {item.title}
            </h4>

            <p className="text-slate-400">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-20">
        <h3 className="text-3xl font-bold mb-6">
          Ready to build something impactful?
        </h3>

        <a
          href="#contact"
          className="inline-block px-8 py-4 rounded-2xl bg-cyan-500 text-black font-bold hover:scale-105 transition"
        >
          Let's Connect →
        </a>
      </div>
    </section>
  );
}

export default WhyHireMe;