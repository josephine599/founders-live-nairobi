import { Link } from "react-router-dom";

function Events() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24">

      <div className="max-w-5xl mx-auto text-center">

        <h1 className="text-5xl md:text-6xl font-bold text-cyan-400">
          Events
        </h1>

        <p className="text-slate-400 mt-5 text-lg">
          Join live founder pitch nights and networking experiences.
        </p>

        <div className="mt-14 bg-slate-900 border border-slate-800 rounded-2xl p-10">

          <h2 className="text-3xl md:text-4xl font-bold">
            Founders Pitch Night Nairobi
          </h2>

          <p className="text-slate-300 mt-5 text-lg">
            Connect with founders, investors, and mentors in one space.
          </p>

          <div className="mt-6 text-slate-300 space-y-2 text-lg">
            <p>📅 27 August 2026</p>
            <p>⏰ 6:00 PM - 9:00 PM</p>
            <p>📍 Artcaffe Restaurant Britam</p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">

            <Link
              to="/events/founders-live-nairobi-12"
              className="px-8 py-4 bg-cyan-500 text-black rounded-xl font-semibold hover:bg-cyan-400 transition"
            >
              RSVP Now
            </Link>

            <button className="px-8 py-4 border border-slate-700 rounded-xl hover:border-cyan-400 transition">
              Live Soon
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Events;