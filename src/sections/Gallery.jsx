const images = [
  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=90",
];

function Gallery() {
  return (
    <section id="gallery" className="py-28 bg-[#faf9f6]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-amber-600 font-semibold uppercase tracking-[4px] text-sm">
            Gallery
          </p>

          <h2 className="font-serif text-4xl md:text-5xl mt-4">
            A Glimpse of
            <span className="italic text-amber-600">
              {" "}Azure
            </span>
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-14">

          {images.map((image, index) => (

            <div
              key={image}
              className={`overflow-hidden rounded-2xl ${
                index === 0 || index === 3
                  ? "md:row-span-2"
                  : ""
              }`}
            >

              <img
                src={image}
                alt="Azure Grand Resort"
                className="w-full h-full min-h-64 object-cover hover:scale-105 transition duration-700"
              />

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Gallery;