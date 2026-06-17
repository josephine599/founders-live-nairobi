import foundersLiveLogo from "../../assets/founders-live-logo.png";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-32 overflow-hidden"
    >
      {/* Background Logo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src={foundersLiveLogo}
          alt="Founders Live Nairobi"
          className="w-[150%] md:w-[130%] lg:w-[110%] opacity-[0.05] object-contain"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-950/50"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <span className="text-cyan-400 uppercase tracking-widest text-sm">
          Nairobi's Startup Community
        </span>

        <h1 className="text-5xl md:text-7xl font-bold mt-6 mb-6">
          Founders Live Nairobi
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto">
          Connecting entrepreneurs, startups, investors, and innovators
          through unforgettable live startup events.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/events"
            className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl font-semibold transition"
          >
            View Events
          </a>

          <a
            href="#about"
            className="px-8 py-4 border border-slate-700 hover:border-cyan-500 rounded-xl font-semibold transition"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;