function Community() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24">

      <div className="max-w-5xl text-center">

        <h1 className="text-5xl md:text-6xl text-cyan-400 font-bold">
          Community
        </h1>

        <p className="text-slate-400 mt-5 text-lg">
          A growing ecosystem of founders, builders, and innovators in Nairobi.
        </p>

        <div className="mt-14 grid md:grid-cols-3 gap-6 text-left">

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <h2 className="text-cyan-400 font-semibold text-xl">
              Wokapota Meetups
            </h2>
            <p className="text-slate-300 mt-4 text-sm">
              Monthly gatherings where founders pitch ideas, share progress,
              and connect in real life.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <h2 className="text-cyan-400 font-semibold text-xl">
              WhatsApp Channels
            </h2>
            <p className="text-slate-300 mt-4 text-sm">
              Stay updated with opportunities, discussions, and collaborations.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <h2 className="text-cyan-400 font-semibold text-xl">
              Founder Network
            </h2>
            <p className="text-slate-300 mt-4 text-sm">
              A strong support system of builders, mentors, and investors.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Community;