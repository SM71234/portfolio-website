import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";

function Contact() {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-6 py-40"
    >
      <div className="text-center mb-20">
        <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
          Get In Touch
        </span>

        <h2 className="text-5xl font-bold mt-4 mb-6">
          Let's Build Something Amazing
        </h2>

        <p className="text-slate-400 max-w-3xl mx-auto text-lg">
          Open to opportunities, collaborations and interesting
          conversations about technology.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">

        {/* Left Side */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl">
          <h3 className="text-3xl font-bold mb-8">
            Contact Information
          </h3>

          <div className="space-y-6">

            <a
              href="mailto:sankalpmisal007@gmail.com"
              className="flex items-center gap-4 hover:text-cyan-400 transition"
            >
              <HiOutlineMail size={28} />
              <span>sankalpmisal007@gmail.com</span>
            </a>

            <a
              href="https://github.com/SM71234"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 hover:text-cyan-400 transition"
            >
              <FaGithub size={28} />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/sankalp-misal6/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 hover:text-cyan-400 transition"
            >
              <FaLinkedin size={28} />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://x.com/MisalSankalp"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 hover:text-cyan-400 transition"
            >
              <FaXTwitter size={28} />
              <span>X (Twitter)</span>
            </a>

          </div>
        </div>

        {/* Right Side */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl">
          <h3 className="text-3xl font-bold mb-8">
            Send a Message
          </h3>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10"
            />

            <button
              type="submit"
              className="px-8 py-4 rounded-xl bg-cyan-500 text-black font-bold"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;