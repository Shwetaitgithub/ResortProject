import { ArrowDown, Star } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[720px] h-screen max-h-[900px] flex items-center overflow-hidden"
    >

      {/* Background Image */}

      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2200&q=90"
        alt="Luxury resort"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-slate-950/55" />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/30" />

      {/* Content */}

      <div className="relative max-w-7xl mx-auto px-6 w-full text-center text-white pt-24">

        <div className="flex justify-center gap-1 text-amber-400 mb-5">

          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={17}
              fill="currentColor"
            />
          ))}

        </div>

        <p className="uppercase tracking-[6px] text-sm text-amber-300">
          Welcome to Azure Grand Resort
        </p>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mt-5 leading-tight">
          Escape to
          <span className="block text-amber-300 italic">
            Extraordinary
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-white/80 text-lg mt-7 leading-relaxed">
          Experience unforgettable moments surrounded by
          nature, luxury, comfort and exceptional hospitality.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-9">

          <a
            href="#booking"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-8 py-4 rounded-full font-semibold transition"
          >
            Reserve Your Stay
          </a>

          <a
            href="#rooms"
            className="border border-white/50 hover:bg-white hover:text-slate-900 px-8 py-4 rounded-full font-semibold transition"
          >
            Explore Rooms
          </a>

        </div>

      </div>

      {/* Scroll */}

      <a
        href="#booking"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-white/70 flex flex-col items-center gap-2"
      >

        <span className="text-[10px] uppercase tracking-[3px]">
          Discover
        </span>

        <ArrowDown size={18} />

      </a>

    </section>
  );
}

export default Hero;