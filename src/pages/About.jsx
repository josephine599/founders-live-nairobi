function About() {
  return (
    <section
      id="about"
      className="py-32 px-6 flex items-center justify-center"
    >
      <div className="max-w-5xl mx-auto text-center">

        <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm font-semibold">
          About Founders Live Nairobi
        </span>

        <h2 className="text-5xl md:text-7xl font-bold mt-6 mb-10 leading-tight">
          Building Nairobi's Most
          <br />
          Connected Startup Community
        </h2>

        <p className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-4xl mx-auto">
          Founders Live Nairobi is part of the global Founders Live movement,
          bringing together entrepreneurs, investors, innovators, creators,
          and startup enthusiasts through engaging live events and meaningful
          community experiences.
        </p>

        <p className="text-lg text-slate-400 leading-relaxed max-w-4xl mx-auto mt-8">
          Our mission is to provide a platform where founders can showcase
          their ideas, gain valuable feedback, connect with investors,
          discover new opportunities, and become part of a supportive
          ecosystem that helps startups grow and thrive.
        </p>

        <p className="text-lg text-slate-400 leading-relaxed max-w-4xl mx-auto mt-8">
          Through pitch competitions, networking sessions, community events,
          mentorship opportunities, and startup showcases, Founders Live
          Nairobi empowers entrepreneurs to transform bold ideas into
          successful ventures while strengthening Kenya's innovation ecosystem.
        </p>

        {/* Highlights */}
        <div className="grid md:grid-cols-3 gap-6 mt-20 mb-40">

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold mb-3">
              Startup Pitches
            </h3>
            <p className="text-slate-400">
              Founders present their ideas live and receive valuable feedback.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="text-2xl font-bold mb-3">
              Networking
            </h3>
            <p className="text-slate-400">
              Connect with founders, investors, mentors, and innovators.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <div className="text-5xl mb-4">🌍</div>
            <h3 className="text-2xl font-bold mb-3">
              Community
            </h3>
            <p className="text-slate-400">
              Join a growing ecosystem dedicated to entrepreneurship and innovation.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;