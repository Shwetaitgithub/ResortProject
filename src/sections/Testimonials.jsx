const reviews = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    review:
      "Absolutely beautiful resort. The rooms were stunning, the staff was incredibly warm and the entire experience felt magical.",
  },
  {
    name: "Rahul Mehta",
    location: "Delhi",
    review:
      "One of the best stays we've ever had. The food, service and location were exceptional. We will definitely return.",
  },
  {
    name: "Ananya Kapoor",
    location: "Bengaluru",
    review:
      "Perfect place for a peaceful weekend. Everything from check-in to checkout was seamless and luxurious.",
  },
];

function Testimonials() {
  return (
    <section className="py-28 bg-[#faf9f6]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-amber-600 uppercase tracking-[4px] text-sm font-semibold">
            Guest Experiences
          </p>

          <h2 className="font-serif text-4xl md:text-5xl mt-4">
            Loved By Our
            <span className="italic text-amber-600">
              {" "}Guests
            </span>
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-14">

          {reviews.map((review) => (

            <div
              key={review.name}
              className="bg-white rounded-3xl p-8 shadow-sm"
            >

              <div className="text-amber-400 text-xl">
                ★★★★★
              </div>

              <p className="text-slate-600 mt-5 leading-relaxed">
                "{review.review}"
              </p>

              <div className="mt-7 pt-5 border-t">

                <p className="font-semibold">
                  {review.name}
                </p>

                <p className="text-sm text-slate-400">
                  {review.location}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;