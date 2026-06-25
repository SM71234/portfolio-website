import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import { motion } from "framer-motion";

function Hero() {
    const techStack = [
        { name: "React", position: "top-10 left-8" },
        { name: "Node.js", position: "top-8 right-6" },
        { name: "Socket.IO", position: "top-4 left-1/2 -translate-x-1/2" },
        { name: "PostgreSQL", position: "bottom-8 left-6    " },
        { name: "Tailwind", position: "bottom-10 right-8" },
    ];

    return (
        <section className="relative min-h-screen flex items-center pt-32 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 blur-[180px] rounded-full" />
            <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-purple-500/20 blur-[220px] rounded-full" />

            <div className="max-w-7xl mx-auto w-full px-8 grid lg:grid-cols-2 gap-16 items-center">

                {/* LEFT */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="text-cyan-400 font-medium tracking-wide mb-6">
                        Full Stack Developer • Technical Operations Executive
                    </p>

                    <h1 className="text-4xl lg:text-5xl font-black leading-none text-white">
                        Hi, I'm
                    </h1>

                    <h1 className="mt-2 text-6xl lg:text-7xl font-black leading-none bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-400 bg-clip-text text-transparent">
                        Sankalp
                    </h1>

                    <div className="text-2xl md:text-3xl font-semibold text-slate-300">
                        <TypeAnimation
                            sequence={[
                                "Full Stack Developer",
                                2000,
                                "Technical Operations Executive",
                                2000,
                                "UI/UX Enthusiast",
                                2000,
                                "Tech Explorer",
                                2000,
                                "Problem Solver",
                                2000,
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                        />
                    </div>

                    <p className="mt-4 max-w-2xl text-slate-400 text-lg leading-relaxed">
                        Crafting modern interfaces and scalable applications.
                        Passionate about building real-time systems, beautiful user
                        experiences and solving meaningful problems through technology.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-5 mt-10">
                        <button className="px-8 py-4 rounded-2xl bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/20 hover:scale-105 transition duration-300">
                            View Projects →
                        </button>

                        <button className="px-8 py-4 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md hover:bg-white/10 transition duration-300">
                            Download Resume ↗
                        </button>
                    </div>

                    {/* Socials */}
                    <div className="flex gap-6 mt-12 text-3xl text-slate-400">
                        <a
                            href="https://github.com/SM71234"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-cyan-400 hover:scale-110 transition"
                        >
                            <FaGithub />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/sankalp-misal6/"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-cyan-400 hover:scale-110 transition"
                        >
                            <FaLinkedin />
                        </a>

                        <a
                            href="https://x.com/MisalSankalp"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-cyan-400 hover:scale-110 transition"
                        >
                            <FaXTwitter />
                        </a>

                        <a
                            href="mailto:sankalpmisal007@gmail.com"
                            className="hover:text-cyan-400 hover:scale-110 transition"
                        >
                            <HiOutlineMail />
                        </a>
                    </div>
                </motion.div>

                {/* RIGHT */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative flex justify-center"
                >
                    <div className="relative w-[450px] h-[450px] rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl flex items-center justify-center overflow-hidden">

                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5" />

                        {/* Illustration Placeholder */}
                        <div className="relative text-center z-10">
                            <div className="text-[120px] mb-6">💻</div>

                            <h3 className="text-4xl font-bold text-white">
                                Developer Workspace
                            </h3>

                            <p className="mt-3 text-slate-400">
                                Full Stack • Design • Innovation
                            </p>
                        </div>

                        {/* Floating Pills */}
                        {techStack.map((tech, index) => (
                            <motion.span
                                key={index}
                                animate={{
                                    y: [0, -8, 0],
                                }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 3 + index,
                                }}
                                className={`absolute ${tech.position} px-4 py-2 rounded-full border border-white/10 bg-white/10 backdrop-blur-xl text-sm font-medium`}
                            >
                                {tech.name}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default Hero;
