import { motion } from "framer-motion";


const cards = [
  {
    icon: "🎓",
    title: "Education",
    description:
      "B.Tech Computer Science & Engineering at Sanjay Ghodawat University with a CGPA of 7.9.",
  },
  {
    icon: "💼",
    title: "Experience",
    description:
      "Technical Operations Executive at Rotex IT Solutions since January 2026.",
  },
  {
    icon: "🚀",
    title: "Builder",
    description:
      "Built projects like Auto Sarthi, DocManager, Jarvis and My Very Own ChatGPT.",
  },
  {
    icon: "🎨",
    title: "Designer",
    description:
      "Passionate about UI/UX, modern web experiences and frontend development.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-32"
    >
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold mb-6">
          About Me
        </h2>

        <p className="text-slate-400 max-w-3xl mx-auto text-lg">
          Passionate about building scalable applications,
          crafting intuitive user experiences and exploring
          modern technologies.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
          >
            <div className="text-5xl mb-4">
              {card.icon}
            </div>

            <h3 className="text-2xl font-bold mb-4">
              {card.title}
            </h3>

            <p className="text-slate-400 leading-relaxed">
              {card.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default About;