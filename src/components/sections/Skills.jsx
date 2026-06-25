import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Vite",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "Flask",
    ],
  },
  {
    title: "Database",
    skills: [
      "PostgreSQL",
      "Supabase",
      "MySQL",
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Socket.IO",
      "REST APIs",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-6 py-32"
    >
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold mb-6">
          Tech Stack
        </h2>

        <p className="text-slate-400 max-w-3xl mx-auto text-lg">
          Technologies and tools I use to design,
          develop and deploy modern web applications.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {skillGroups.map((group, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -8 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
          >
            <h3 className="text-2xl font-bold mb-6">
              {group.title}
            </h3>

            <div className="flex flex-wrap gap-4">
              {group.skills.map((skill, skillIndex) => (
                <span
                  key={skillIndex}
                  className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
