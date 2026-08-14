import { MapPin, Navigation } from "lucide-react";

function Location() {
  return (
    <section
      id="location"
      className="py-28 bg-white"
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          <div>

            <p className="text-amber-600 uppercase tracking-[4px] text-sm font-semibold">
              Find Us
            </p>

            <h2 className="font-serif text-4xl md:text-5xl mt-4">
              Your Escape Is
              <span className="block italic text-amber-600">
                Closer Than You Think
              </span>
            </h2>

            <p className="text-slate-500 mt-6 leading-relaxed">
              Located in one of India's most beautiful destinations,
              Azure Grand Resort offers the perfect combination of
              accessibility and peaceful surroundings.
            </p>

            <div className="flex gap-4 mt-8">

              <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                <MapPin size={22} />
              </div>

              <div>

                <p className="font-semibold">
                  Azure Grand Resort
                </p>

                <p className="text-slate-500 mt-1">
                  Lakeside Road, Maharashtra, India
                </p>

              </div>

            </div>

            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-7 bg-slate-900 text-white px-6 py-3 rounded-full hover:bg-amber-500 hover:text-slate-950 transition"
            >
              <Navigation size={17} />
              Get Directions
            </a>

          </div>

          {/* Map Placeholder */}

          <div className="h-[420px] rounded-3xl overflow-hidden bg-slate-200">

            <iframe
              title="Azure Grand Resort Location"
              src="https://www.google.com/maps?q=Mumbai,India&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default Location;