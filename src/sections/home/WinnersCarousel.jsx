function WinnersCarousel() {
  const winners = [
    {
      name: "Aisha Mwangi",
      startup: "FarmLink AI",
      description:
        "AI-powered platform connecting smallholder farmers to buyers."
    },
    {
      name: "Brian Otieno",
      startup: "MobiHealth Kenya",
      description:
        "Mobile-first healthcare access for rural communities."
    },
    {
      name: "Sarah Wanjiku",
      startup: "EduTrack",
      description:
        "Student performance tracking for African schools."
    },
    {
      name: "Kevin Mutiso",
      startup: "PaySwift",
      description:
        "Instant payment infrastructure for SMEs."
    }
  ];

  return (
    <section className="py-28 px-6 flex justify-center">
      <div className="max-w-6xl w-full text-center">

        {/* Header */}
        <div className="mb-16">
          <span className="text-cyan-400 uppercase tracking-widest text-sm">
            Winners
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Past Winning Founders
          </h2>

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto">
            Meet the founders who took the stage and turned their ideas into momentum.
          </p>
        </div>

        {/* Carousel */}
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-6 w-max px-2">

            {winners.map((winner) => (
              <div
                key={winner.name}
                className="min-w-[300px] bg-slate-900/70 border border-slate-800 rounded-2xl p-6 text-left hover:border-cyan-500/40 transition"
              >
                <div className="text-cyan-400 text-sm mb-2">
                  {winner.year}
                </div>

                <h3 className="text-xl font-bold mb-1">
                  {winner.name}
                </h3>

                <p className="text-slate-300 text-sm mb-4">
                  {winner.startup}
                </p>

                <p className="text-slate-400 text-sm leading-relaxed">
                  {winner.description}
                </p>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}

export default WinnersCarousel;