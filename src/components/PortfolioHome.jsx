export default function PortfolioHome() {
  return (
    <>
      <section className="min-h-screen">

  {/* Background Video */}

  {/* GLOBAL BACKGROUND VIDEO */}

<video
  autoPlay
  loop
  muted
  playsInline
  className="fixed inset-0 w-full h-full object-cover -z-20"
>
  <source
    src="/bg-video.mp4"
    type="video/mp4"
  />
</video>

{/* GLOBAL OVERLAY */}

<div className="fixed inset-0 bg-black/75 -z-10"></div>

  {/* Hero Content */}

  <div className="relative z-10 px-8 md:px-20 py-10">

    {/* Portfolio Label */}

    <div className="text-center mb-16">
      <h1 className="text-sm tracking-[0.4em] text-gray-300 uppercase">
        MY PORTFOLIO
      </h1>
    </div>

    <div className="flex justify-between items-center min-h-[70vh]">

      {/* Left Side */}

      <div className="max-w-2xl">

        <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-400 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
          ADITYA ARORA
        </h1>

        <h2 className="mt-4 font-sans text-xs md:text-sm font-semibold tracking-[0.4em] uppercase text-[#d4af37] drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]">
          FULL STACK DEVELOPER
        </h2>

        <p className="mt-8 font-sans text-sm md:text-base text-slate-300 font-light tracking-wide leading-relaxed max-w-xl">
          Building modern web applications and immersive
          user experiences.
        </p>

        {/* Buttons */}

        <div className="flex gap-6 mt-10">

          <a
            href="#projects"
            className="px-6 py-3 border border-[#d4af37]/60 text-[#d4af37] uppercase tracking-wider hover:bg-[#d4af37] hover:text-black transition-all duration-300 rounded-md"
          >
            View Projects
          </a>

          <a
  href="/RESUME.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="px-6 py-3 bg-[#d4af37] text-black uppercase tracking-wider hover:scale-105 transition-all duration-300 rounded-md"
>
  View Resume
</a>

        </div>

      </div>

      {/* Right Side */}

      <div>

        <img
          src="/IMG_7142.jpg"
          alt="Aditya Arora"
          className="w-48 h-64 md:w-64 md:h-80 object-cover object-left rounded-lg border-l-2 border-[#d4af37]/50 shadow-[10px_10px_30px_rgba(0,0,0,0.8)] grayscale-[10%] contrast-[115%]"
        />

      </div>

    </div>

  </div>

</section>

      <section className="min-h-screen px-10 py-20">

  <h1 className="text-center text-sm tracking-[0.4em] text-gray-400 uppercase mb-16">
    Skills
  </h1>

  <div className="flex flex-wrap justify-center gap-8">

    <div className="w-52 h-52 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 flex flex-col items-center justify-center gap-4 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">
      <div className="text-6xl">⚛️</div>
      <h3 className="text-lg font-semibold text-white">React</h3>
    </div>

    <div className="w-52 h-52 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 flex flex-col items-center justify-center gap-4 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">
      <div className="text-6xl">🌐</div>
      <h3 className="text-lg font-semibold text-white">HTML5</h3>
    </div>

    <div className="w-52 h-52 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 flex flex-col items-center justify-center gap-4 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">
      <div className="text-6xl">🎨</div>
      <h3 className="text-lg font-semibold text-white">CSS3</h3>
    </div>

    <div className="w-52 h-52 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 flex flex-col items-center justify-center gap-4 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">
      <div className="text-6xl">🟨</div>
      <h3 className="text-lg font-semibold text-white">JavaScript</h3>
    </div>

    <div className="w-52 h-52 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 flex flex-col items-center justify-center gap-4 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">
      <div className="text-6xl">🟢</div>
      <h3 className="text-lg font-semibold text-white">Node.js</h3>
    </div>

    <div className="w-52 h-52 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 flex flex-col items-center justify-center gap-4 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">
      <div className="text-6xl">🚂</div>
      <h3 className="text-lg font-semibold text-white">Express.js</h3>
    </div>

    <div className="w-52 h-52 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 flex flex-col items-center justify-center gap-4 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">
      <div className="text-6xl">🍃</div>
      <h3 className="text-lg font-semibold text-white">MongoDB</h3>
    </div>

    <div className="w-52 h-52 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 flex flex-col items-center justify-center gap-4 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">
      <div className="text-6xl">🗄️</div>
      <h3 className="text-lg font-semibold text-white">MySQL</h3>
    </div>

    <div className="w-52 h-52 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 flex flex-col items-center justify-center gap-4 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">
      <div className="text-6xl">🌿</div>
      <h3 className="text-lg font-semibold text-white">Git</h3>
    </div>

    <div className="w-52 h-52 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 flex flex-col items-center justify-center gap-4 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">
      <div className="text-6xl">🐙</div>
      <h3 className="text-lg font-semibold text-white">GitHub</h3>
    </div>

  </div>

</section>
      <section className="min-h-screen px-10 py-20">

  {/* Section Heading */}
  <h1 className="text-center text-sm tracking-[0.4em] text-gray-400 uppercase mb-16">
    Certifications
  </h1>

  {/* Certificates Container */}
  <div className="flex flex-wrap justify-center gap-8">

    {/* Certificate 1 */}
    <div className="w-72 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 p-6 text-center hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">

      <h2 className="text-xl font-semibold text-white">
        SQL (Basic)
      </h2>

      <p className="text-slate-400 mt-2">
        HackerRank
      </p>

      <p className="text-[#d4af37] mt-4">
        March 2026
      </p>

      <button className="mt-6 px-4 py-2 border border-[#d4af37]/50 text-[#d4af37] rounded-md hover:bg-[#d4af37] hover:text-black transition-all">
        View Certificate
      </button>

    </div>

    {/* Certificate 2 */}
    <div className="w-72 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 p-6 text-center hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">

      <h2 className="text-xl font-semibold text-white">
        SQL (Intermediate)
      </h2>

      <p className="text-slate-400 mt-2">
        HackerRank
      </p>

      <p className="text-[#d4af37] mt-4">
        April 2026
      </p>

      <button className="mt-6 px-4 py-2 border border-[#d4af37]/50 text-[#d4af37] rounded-md hover:bg-[#d4af37] hover:text-black transition-all">
        View Certificate
      </button>

    </div>

    {/* Certificate 3 */}
    <div className="w-72 rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 p-6 text-center hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">

      <h2 className="text-xl font-semibold text-white">
        Under25 Crew
      </h2>

      <p className="text-slate-400 mt-2">
        Student Leadership & Event Management
      </p>

      <p className="text-[#d4af37] mt-4">
        November 2025
      </p>

      <button className="mt-6 px-4 py-2 border border-[#d4af37]/50 text-[#d4af37] rounded-md hover:bg-[#d4af37] hover:text-black transition-all">
        View Certificate
      </button>

    </div>

  </div>

</section>
      <section
  id="projects"
  className="min-h-screen px-10 py-20"
>

  {/* Section Heading */}
  <h1 className="text-center text-sm tracking-[0.4em] text-gray-400 uppercase mb-16">
    Projects
  </h1>

  {/* Featured Projects */}
  <h2 className="text-3xl font-bold text-white mb-10 text-center">
    Featured Projects
  </h2>

  <div className="grid md:grid-cols-3 gap-8 mb-20">

    {/* Stock Predictor */}
    <div className="rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 p-6 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">

      <h3 className="text-2xl font-semibold text-white">
        Stock Predictor
      </h3>

      <p className="text-slate-400 mt-4">
        Analyze stocks, visualize market trends, and
        explore stock prediction features.
      </p>

      <p className="text-[#d4af37] mt-4">
        React • APIs • Charts
      </p>

      <div className="flex gap-4 mt-6">
        <a href="#" className="text-[#d4af37] hover:text-white">
          GitHub
        </a>

        <a href="#" className="text-[#d4af37] hover:text-white">
          Live Demo
        </a>
      </div>

    </div>

    {/* MedAssist Punjab */}
    <div className="rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 p-6 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">

      <h3 className="text-2xl font-semibold text-white">
        MedAssist Punjab
      </h3>

      <p className="text-slate-400 mt-4">
        Healthcare-focused application aimed at
        improving accessibility and assistance.
      </p>

      <p className="text-[#d4af37] mt-4">
        React • Node • MongoDB
      </p>

      <div className="flex gap-4 mt-6">
        <a href="#" className="text-[#d4af37] hover:text-white">
          GitHub
        </a>

        <a href="#" className="text-[#d4af37] hover:text-white">
          Live Demo
        </a>
      </div>

    </div>

    {/* PDC Website */}
    <div className="rounded-2xl bg-slate-900/80 border border-[#d4af37]/30 p-6 hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]">

      <h3 className="text-2xl font-semibold text-white">
        PDC Website
      </h3>

      <p className="text-slate-400 mt-4">
        Team project for the official PDC Club website.
        Currently under active development.
      </p>

      <p className="text-[#d4af37] mt-4">
        React • Tailwind CSS
      </p>

      <div className="flex gap-4 mt-6">
        <a href="#" className="text-[#d4af37] hover:text-white">
          GitHub
        </a>
      </div>

    </div>

  </div>

  {/* Other Projects */}
  <h2 className="text-3xl font-bold text-white mb-10 text-center">
    Other Projects
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    {/* Portfolio */}
    <div className="rounded-2xl bg-slate-900/80 border border-[#d4af37]/20 p-6 text-center">
      <h3 className="text-white font-semibold">Portfolio Website</h3>
      <p className="text-slate-400 mt-2">
        React • Tailwind CSS
      </p>
    </div>

    {/* Weather App */}
    <div className="rounded-2xl bg-slate-900/80 border border-[#d4af37]/20 p-6 text-center">
      <h3 className="text-white font-semibold">Weather App</h3>
      <p className="text-slate-400 mt-2">
        JavaScript • API
      </p>
    </div>

    {/* Drum Kit */}
    <div className="rounded-2xl bg-slate-900/80 border border-[#d4af37]/20 p-6 text-center">
      <h3 className="text-white font-semibold">Drum Kit</h3>
      <p className="text-slate-400 mt-2">
        JavaScript • DOM
      </p>
    </div>

  </div>

</section>
      <section className="py-20 px-10">

  <footer className="max-w-5xl mx-auto text-center border-t border-[#d4af37]/20 pt-12">

    <h2 className="text-3xl font-bold text-white tracking-wider">
      ADITYA ARORA
    </h2>

    <p className="text-slate-400 mt-2">
      Full Stack Developer
    </p>

    <div className="flex justify-center gap-8 mt-8">

      <a
        href="https://github.com/aditya-8005"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#d4af37] hover:text-white transition-all"
      >
        GitHub
      </a>

      <a
        href="https://linkedin.com/in/aditya-arora0508"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#d4af37] hover:text-white transition-all"
      >
        LinkedIn
      </a>

      <a
        href="https://www.instagram.com/_aadityaarora_"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#d4af37] hover:text-white transition-all"
      >
        Instagram
      </a>

      <a
        href="mailto:deskspaceaditya@gmail.com"
        className="text-[#d4af37] hover:text-white transition-all"
      >
        Email
      </a>

    </div>

    <p className="mt-10 text-sm text-slate-500">
      © 2026 Aditya Arora. All Rights Reserved.
    </p>

  </footer>

</section>
    </>
  );
}