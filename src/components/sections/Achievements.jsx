import { motion } from "framer-motion";

const achievements = [
  {
    title: "Final Year B.Tech CSE",
    description:
      "Pursuing Computer Science & Engineering at Sanjay Ghodawat University.",
    icon: "🎓",
  },
  {
    title: "Technical Operations Executive",
    description:
      "Currently working at Rotex IT Solutions handling operational and technical workflows.",
    icon: "💼",
  },
  {
    title: "Built Auto Sarthi",
    description:
      "Developed a real-time ride booking platform using React, Node.js and Socket.IO.",
    icon: "🚖",
  },
  {
    title: "Full Stack Developer",
    description:
      "Experienced in frontend, backend, databases and deployment workflows.",
    icon: "🌐",
  },
];

function Achievements() {
  return (
    <section
      id="achievements"
      className="max-w-7xl mx-auto px-6 py-40"
    >
      <div className="text-center mb-20">
        <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
          Highlights
        </span>

        <h2 className="text-5xl font-bold mt-4 mb-6">
          Achievements
        </h2>

        <p className="text-slate-400 max-w-3xl mx-auto text-lg">
          Key milestones that define my journey as a developer and technology enthusiast.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -8 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
          >
            <div className="text-5xl mb-5">
              {item.icon}
            </div>

            <h3 className="text-2xl font-bold mb-4">
              {item.title}
            </h3>

            <p className="text-slate-400">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;