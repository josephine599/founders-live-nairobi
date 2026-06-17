function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Apply",
      desc: "Submit your startup application and earn a chance to pitch your vision in front of the Nairobi startup community."
    },
    {
      number: "02",
      title: "99-Second Pitch",
      desc: "Selected founders take the stage and deliver a fast-paced 99-second pitch showcasing their startup."
    },
    {
      number: "03",
      title: "Audience Vote",
      desc: "Attendees cast live votes, helping identify the startup with the strongest potential and impact."
    },
    {
      number: "04",
      title: "Winner Announced",
      desc: "The winning founder gains visibility, recognition, valuable connections, and new growth opportunities."
    }
  ];

  return (
    <section
      id="how-it-works"
      className="pt-10 pb-32 px-6"
    >
      <div className="w-full flex flex-col items-center">

        {/* Header */}
        <div className="text-center max-w-4xl mb-24">

          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            How Founders Live Nairobi Works
          </h2>

          <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
            Founders Live Nairobi brings together entrepreneurs,
            investors, creators, and innovators through an exciting
            startup pitch competition where ideas are showcased,
            connections are built, and winners are chosen live by
            the community.
          </p>

        </div>

        {/* Steps */}
        <div className="max-w-7xl w-full">

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-slate-900/70 border border-slate-800 rounded-3xl p-10 min-h-[320px] flex flex-col justify-center text-center hover:border-cyan-500/40 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-cyan-400 text-7xl font-bold mb-6">
                  {step.number}
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {step.title}
                </h3>

                <p className="text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;