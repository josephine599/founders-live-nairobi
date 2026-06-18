import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800">
      
      <div className="max-w-full mx-auto px-4  sm:px-6 h-16 flex items-center justify-around">

        {/* Logo */}
        <Link
          to="/"
          className="text-lg md:text-2xl font-li text-cyan-400"
        >
          <h1>FOUNDERS LIVE NAIROBI</h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6">

          <Link
            to="/"
            className="text-slate-300 hover:text-cyan-400 transition"
          >
            Home
          </Link>

          {location.pathname === "/" ? (
            <>
              <button
                onClick={() => scrollToSection("about")}
                className="text-slate-300 hover:text-cyan-400 transition"
              >
                About
              </button>

              <button
                onClick={() => scrollToSection("how-it-works")}
                className="text-slate-300 hover:text-cyan-400 transition"
              >
                How FLN Works
              </button>

              <button
                onClick={() => scrollToSection("winners")}
                className="text-slate-300 hover:text-cyan-400 transition"
              >
                Winners
              </button>
            </>
          ) : (
            <Link
              to="/"
              className="text-slate-300 hover:text-cyan-400 transition"
            >
              Explore
            </Link>
          )}

          <Link
            to="/events"
            className="text-slate-300 hover:text-cyan-400 transition"
          >
            Events
          </Link>

          <Link
            to="/community"
            className="text-slate-300 hover:text-cyan-400 transition"
          >
            Community
          </Link>

        </div>

        {/* CTA */}
        <Link
          to="/events"
          className="w-40 text-center bg-cyan-500 hover:bg-cyan-200 text-slate-950 px-4 py-2 rounded-lg font-semibold transition text-sm"
        >
          Join Us
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;