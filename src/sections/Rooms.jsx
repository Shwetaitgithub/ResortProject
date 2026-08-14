const rooms = [
  {
    name: "Deluxe Garden Room",
    price: "₹8,500",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=90",
    description:
      "Elegant room with garden views, king-size bed and modern amenities.",
  },
  {
    name: "Premium Ocean Suite",
    price: "₹14,500",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=90",
    description:
      "Spacious suite featuring panoramic views and a private lounge.",
  },
  {
    name: "Royal Private Villa",
    price: "₹24,500",
    image:
      "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1200&q=90",
    description:
      "A private luxury villa with pool, terrace and premium hospitality.",
  },
];

function Rooms() {
  return (
    <section id="rooms" className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-3xl mx-auto">

          <p className="text-amber-600 font-semibold uppercase tracking-[4px] text-sm">
            Rooms & Suites
          </p>

          <h2 className="font-serif text-4xl md:text-5xl mt-4">
            Your Private
            <span className="italic text-amber-600">
              {" "}Sanctuary
            </span>
          </h2>

          <p className="text-slate-500 mt-5">
            Beautiful spaces designed for deep relaxation,
            peaceful mornings and unforgettable evenings.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-7 mt-14">

          {rooms.map((room) => (

            <div
              key={room.name}
              className="group bg-[#faf9f6] rounded-3xl overflow-hidden hover:shadow-2xl transition duration-500"
            >

              <div className="relative overflow-hidden">

                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-72 object-cover group-hover:scale-105 transition duration-700"
                />

                <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-full text-sm font-semibold">
                  From {room.price} / night
                </div>

              </div>

              <div className="p-7">

                <h3 className="font-serif text-2xl">
                  {room.name}
                </h3>

                <p className="text-slate-500 mt-3 leading-relaxed">
                  {room.description}
                </p>

                <a
                  href="#booking"
                  className="inline-block mt-6 text-amber-600 font-semibold hover:text-slate-900 transition"
                >
                  Reserve This Room →
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Rooms;