function NextEventSpotlight() {
  return (
    <section className="py-28 px-6 flex justify-center">
      <div className="max-w-5xl w-full text-center">

        {/* Header */}
        <div className="mb-16">
          <span className="text-cyan-400 uppercase tracking-widest text-sm">
            Next Event
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Don’t Miss What’s Coming Next
          </h2>

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto">
            Be part of the next live pitch night where founders compete, investors connect, and winners are made.
          </p>
        </div>

        {/* Event Card */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-10 text-center hover:border-cyan-500/30 transition">

          <span className="text-cyan-400 uppercase tracking-widest text-sm">
          </span>

          <h3 className="text-3xl md:text-4xl font-bold mt-4">
          </h3>

          <p className="text-slate-300 mt-6">
            27 August 2026 • 6:00 PM - 9:00 PM • Artcaffe Restaurant Britam
          </p>

          <button className="mt-8 px-10 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition">
            RSVP Now
          </button>

          <div className="mt-10">
            <p className="text-slate-500 text-sm">Event Status</p>
            <p className="text-cyan-400 text-3xl font-bold mt-2">
              LIVE SOON
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default NextEventSpotlight;