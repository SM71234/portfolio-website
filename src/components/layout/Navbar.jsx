function Navbar() {
  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-7xl">
      <nav className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-6 py-5 flex items-center justify-between">
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500 flex items-center justify-center font-bold">
            &lt;/&gt;
          </div>

          <div>
            <h1 className="font-bold text-lg">Sankalp Misal</h1>
          </div>
        </div>

        <ul className="hidden md:flex items-center gap-8 text-sm">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button className="hidden md:block bg-cyan-500 hover:bg-cyan-400 transition px-5 py-2 rounded-xl font-medium text-black">
          Resume
        </button>
      </nav>
    </header>
  );
}

export default Navbar;