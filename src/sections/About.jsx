import { Award, Heart, Sparkles } from "lucide-react";

function About() {
  return (
    <section className="py-28 bg-[#faf9f6]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Images */}

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=90"
              alt="Luxury hotel"
              className="w-full h-[500px] object-cover rounded-3xl"
            />

            <img
              src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=90"
              alt="Hotel interior"
              className="absolute -bottom-12 -right-5 md:-right-12 w-48 md:w-64 h-56 object-cover rounded-2xl border-8 border-[#faf9f6] shadow-xl"
            />

          </div>

          {/* Content */}

          <div>

            <p className="text-amber-600 font-semibold uppercase tracking-[4px] text-sm">
              About Azure Grand
            </p>

            <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mt-4 leading-tight">
              Where Every Stay
              <span className="block italic text-amber-600">
                Becomes a Memory
              </span>
            </h2>

            <p className="text-slate-500 mt-6 leading-relaxed">
              Nestled in a breathtaking destination, Azure Grand
              Resort brings together timeless elegance, modern
              comfort and warm Indian hospitality.
            </p>

            <p className="text-slate-500 mt-4 leading-relaxed">
              Whether you're planning a romantic escape, family
              holiday, destination wedding or peaceful weekend,
              every detail is designed around you.
            </p>

            <div className="grid sm:grid-cols-3 gap-5 mt-9">

              <div>
                <Award className="text-amber-500" size={28} />
                <p className="font-semibold mt-3">
                  Award Winning
                </p>
              </div>

              <div>
                <Heart className="text-amber-500" size={28} />
                <p className="font-semibold mt-3">
                  Personal Service
                </p>
              </div>

              <div>
                <Sparkles className="text-amber-500" size={28} />
                <p className="font-semibold mt-3">
                  Luxury Experience
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;