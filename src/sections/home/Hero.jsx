import foundersLiveLogo from "../../assets/founders-live-logo.png";
import { Link } from "react-router-dom";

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
      <div className="absolute inset-0 bg-slate-950/50"/>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl text-center">
        <span className="text-cyan-400 uppercase tracking-widest text-sm">
          Nairobi's Startup Community
        </span>

        <h1 className="md:text-7xl text-5xl font-medium mt-6 mb-6">
          Connecting entrepreneurs, startups, investors, and innovators
          through unforgettable events.
        </h1>

        <div className="flex flex-col sm:flex-row justify-center">
          <Link
          to="/events">
          <button
            className="w-50 sm:w-30 h-10 bg-cyan-500 hover:bg-cyan-50 text-slate-950 rounded-xl font-semibold transition hover:scale-105"
          >
            View Events
          </button>
          </Link>

          <Link
          to="/about"
          >
            <button
              className="w-50 sm:w-30 h-10 border border-slate-700 hover:bg-white hover:text-slate-900 rounded-xl font-semibold transition hover:scale-105"
              >
              Learn More
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;