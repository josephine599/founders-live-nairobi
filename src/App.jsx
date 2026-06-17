import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Events from "./pages/Events";
import Community from "./pages/Community";
import Winners from "./pages/Winners";
import EventDetail from "./pages/EventDetail";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <main className="bg-slate-950 text-white min-h-screen flex flex-col">

      <Navbar />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:slug" element={<EventDetail />} />
          <Route path="/community" element={<Community />} />
          <Route path="/winners" element={<Winners />} />
        </Routes>
      </div>

      <Footer />

    </main>
  );
}

export default App;