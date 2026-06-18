function Winners() {
  const winners = [
    {
      name: "AlphaTech",
      description: "AI logistics startup improving delivery systems."
    },
    {
      name: "FarmLink",
      description: "Connecting farmers directly to buyers."
    },
    {
      name: "EduNext",
      description: "Affordable digital learning platform."
    }
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24">

      <div className="max-w-5xl mx-auto">

        {/* <h1 className="text-5xl md:text-6xl font-bold text-cyan-400">
          Winners
        </h1> */}

        <h1 className="text-white mt-5 text-5xl md:text-7xl">
          Celebrating founders who <span className=" text-cyan-300">stood out</span> in pitch nights.
        </h1>

        <div className="mt-14 grid md:grid-cols-3 gap-6 text-left">

          {winners.map((w, i) => (
            <div
              key={i}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8"
            >
              <h2 className="text-cyan-400 text-xl font-semibold">
                {w.name}
              </h2>
              <p className="text-slate-300 mt-4 text-sm">
                {w.description}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Winners;