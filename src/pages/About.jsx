function About() {
  return (
    <section
      id="about"
      className="px-6 bg-white flex items-center justify-center"
    >
      <div className="max-w-5xl mx-auto ">

        {/* <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm font-semibold">
          About Founders Live Nairobi
        </span> */}

        <h2 className="text-blue-900 text-5xl md:text-7xl font-bold tracking-tighter">
          Nairobi's Most
          Connected Startup Community
        </h2>

        <p className="text-xl text-blue-900 leading-relaxed tracking-tight max-w-4xl mx-auto">
          Founders Live Nairobi is part of the global Founders Live movement,
          bringing together entrepreneurs, investors, innovators, creators,
          and startup enthusiasts through engaging live events and meaningful
          community experiences.
        </p>

        <p className="text-xl text-blue-900 leading-relaxed tracking-tight max-w-4xl mx-auto">
          Our mission is to provide a platform where founders can showcase
          their ideas, gain valuable feedback, connect with investors,
          discover new opportunities, and become part of<span className="font-bold"> a supportive
          ecosystem that helps startups grow and thrive.</span>
        </p>

        <p className="text-xl text-blue-900 leading-relaxed tracking-tight max-w-4xl mx-auto">
          Through pitch competitions, networking sessions, community events,
          mentorship opportunities, and startup showcases, Founders Live
          Nairobi empowers entrepreneurs to <span className="font-bold">
          transform bold ideas into successful ventures </span> 
          while strengthening Kenya's innovation ecosystem.
        </p>

        {/* Highlights */}
        <div className="grid md:grid-cols-3 gap-6 mt-20 mb-40">

          <div className="bg-slate-100 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-2xl text-blue-900 font-extrabold tracking-tighter mb-3">
              Startup Pitches
            </h3>
            <p className="text-blue-400">
              Founders present their ideas live and receive valuable feedback.
            </p>
          </div>

          <div className="bg-slate-100 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-2xl text-blue-900 font-extrabold tracking-tighter mb-3">
              Networking
            </h3>
            <p className="text-blue-400">
              Connect with founders, investors, mentors, and innovators.
            </p>
          </div>

          <div className="bg-slate-100 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-2xl text-blue-900 font-extrabold tracking-tighter mb-3">
              Community
            </h3>
            <p className="text-blue-400">
              Join a growing ecosystem dedicated to entrepreneurship and innovation.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;