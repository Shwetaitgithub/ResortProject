function Offers() {
  return (
    <section id="offers" className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Offer 1 */}

          <div className="relative overflow-hidden rounded-3xl min-h-[420px]">

            <img
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=90"
              alt="Spa offer"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-slate-950/55" />

            <div className="relative p-9 md:p-12 text-white flex flex-col justify-end h-full">

              <span className="text-amber-300 uppercase tracking-[3px] text-xs font-bold">
                Special Offer
              </span>

              <h3 className="font-serif text-4xl mt-3">
                Wellness Escape
              </h3>

              <p className="text-white/80 mt-3 max-w-md">
                Stay 3 nights and receive a complimentary
                spa experience for two.
              </p>

              <a
                href="#booking"
                className="mt-6 inline-block text-amber-300 font-semibold"
              >
                Discover Offer →
              </a>

            </div>

          </div>

          {/* Offer 2 */}

          <div className="bg-amber-50 rounded-3xl p-9 md:p-12 flex flex-col justify-center">

            <p className="text-amber-600 uppercase tracking-[3px] text-xs font-bold">
              Early Bird
            </p>

            <h3 className="font-serif text-4xl mt-4">
              Plan Ahead.
              <span className="block italic text-amber-600">
                Save More.
              </span>
            </h3>

            <p className="text-slate-500 mt-5 leading-relaxed">
              Book your stay 30 days in advance and enjoy
              up to 25% off on selected rooms and suites.
            </p>

            <div className="mt-7">

              <a
                href="#booking"
                className="inline-block bg-slate-900 text-white px-7 py-3 rounded-full hover:bg-amber-500 hover:text-slate-950 transition"
              >
                Book Now
              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Offers;