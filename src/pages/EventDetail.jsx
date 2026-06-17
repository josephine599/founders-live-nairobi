import { useParams } from "react-router-dom";

function EventDetail() {
  const { slug } = useParams();

  return (
    <section className="py-28 px-6 flex justify-center">
      <div className="max-w-4xl w-full text-center">

        <h1 className="text-4xl font-bold text-cyan-400">
          Event: {slug}
        </h1>

        <p className="text-slate-400 mt-4">
          Event details coming from database soon.
        </p>

        <button className="mt-10 px-6 py-3 bg-cyan-500 text-black rounded-xl">
          RSVP Now
        </button>

      </div>
    </section>
  );
}

export default EventDetail;