import { motion } from "framer-motion";

function Projects() {
  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-40"
    >
      <div className="text-center mb-20">
        <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
          Featured Work
        </span>

        <h2 className="text-5xl font-bold mt-4 mb-6">
          Projects
        </h2>

        <p className="text-slate-400 max-w-3xl mx-auto text-lg">
          A selection of projects that showcase my skills in
          full stack development, real-time systems and modern UI design.
        </p>
      </div>

      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white/5 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-xl"
      >
        <div className="grid lg:grid-cols-2">
          
          {/* Left */}
          <div className="p-10">
            <span className="text-cyan-400 text-sm uppercase tracking-widest">
              Featured Project
            </span>

            <h3 className="text-4xl font-bold mt-4">
              Auto Sarthi
            </h3>

            <p className="text-slate-400 mt-4">
              A real-time ride booking platform connecting
              passengers and auto-rickshaw drivers through
              live ride matching, location tracking and
              secure authentication.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              {[
                "React",
                "Node.js",
                "Express",
                "Socket.IO",
                "Supabase",
                "PostgreSQL",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ul className="mt-8 space-y-3 text-slate-300">
              <li>✓ Real-time ride matching</li>
              <li>✓ Live GPS tracking</li>
              <li>✓ Driver verification system</li>
              <li>✓ OTP-based ride start</li>
              <li>✓ Socket.IO powered communication</li>
            </ul>

            <div className="flex gap-4 mt-10">
              <button className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold">
                GitHub
              </button>

              <button className="px-6 py-3 rounded-xl border border-white/10">
                Live Demo
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 min-h-[450px] flex items-center justify-center">
            <div className="text-center">
              <div className="text-8xl mb-4">🚖</div>

              <h4 className="text-2xl font-bold">
                Auto Sarthi
              </h4>

              <p className="text-slate-400 mt-2">
                Real-Time Ride Booking Platform
              </p>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}

export default Projects;