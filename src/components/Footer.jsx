function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-300">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

        {/* Centered Connect Section */}
        <div className="flex flex-col items-center text-center space-y-4">

          <h3 className="text-white font-semibold text-lg">
            Let’s Connect
          </h3>

          <p className="text-sm text-slate-400">
            Email:{" "}
            <a
              href="mailto:founderslivenairobi@gmail.com"
              className="text-cyan-400 hover:underline"
            >
              founderslivenairobi@gmail.com
            </a>
          </p>

          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-cyan-400 transition">
              Twitter
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              LinkedIn
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              Instagram
            </a>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-slate-800 pt-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Founders Live Nairobi
        </div>

      </div>
    </footer>
  );
}

export default Footer;