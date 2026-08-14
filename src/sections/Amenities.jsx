import {
  Waves,
  Utensils,
  Dumbbell,
  Wifi,
  Sparkles,
  Car,
  Coffee,
  Baby,
} from "lucide-react";

const amenities = [
  [Waves, "Infinity Pool", "Relax with breathtaking views."],
  [Utensils, "Fine Dining", "World-class culinary experiences."],
  [Dumbbell, "Fitness Center", "Stay active during your stay."],
  [Wifi, "Free Wi-Fi", "High-speed internet everywhere."],
  [Sparkles, "Luxury Spa", "Relax, rejuvenate and restore."],
  [Car, "Valet Parking", "Convenient private parking."],
  [Coffee, "Breakfast", "Fresh breakfast every morning."],
  [Baby, "Family Friendly", "Comfort for guests of every age."],
];

function Amenities() {
  return (
    <section
      id="amenities"
      className="py-28 bg-slate-950 text-white"
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-amber-400 font-semibold uppercase tracking-[4px] text-sm">
            Resort Amenities
          </p>

          <h2 className="font-serif text-4xl md:text-5xl mt-4">
            Everything You
            <span className="text-amber-400 italic">
              {" "}Deserve
            </span>
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">

          {amenities.map(([Icon, title, description]) => (

            <div
              key={title}
              className="border border-white/10 rounded-2xl p-7 hover:bg-white/5 hover:border-amber-400/40 transition"
            >

              <Icon
                size={30}
                className="text-amber-400"
              />

              <h3 className="font-semibold mt-5">
                {title}
              </h3>

              <p className="text-sm text-slate-400 mt-2">
                {description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Amenities;