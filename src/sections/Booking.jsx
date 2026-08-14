import { Search } from "lucide-react";
import { useState } from "react";

function Booking() {

  const [message, setMessage] = useState("");

  const handleBooking = (e) => {
    e.preventDefault();

    setMessage(
      "Availability request received! Our team will contact you shortly."
    );
  };

  return (
    <section
      id="booking"
      className="relative z-20 -mt-14 px-5"
    >

      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl p-5 md:p-7">

        <form
          onSubmit={handleBooking}
          className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
        >

          <div>
            <label className="text-xs uppercase tracking-wider text-slate-500">
              Check In
            </label>

            <input
              type="date"
              required
              className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-slate-500">
              Check Out
            </label>

            <input
              type="date"
              required
              className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-slate-500">
              Guests
            </label>

            <select className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500">
              <option>2 Adults</option>
              <option>1 Adult</option>
              <option>3 Adults</option>
              <option>4 Adults</option>
              <option>Family</option>
            </select>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-slate-500">
              Room
            </label>

            <select className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500">
              <option>Any Room</option>
              <option>Deluxe Room</option>
              <option>Premium Suite</option>
              <option>Royal Villa</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white py-3.5 rounded-xl font-semibold flex justify-center items-center gap-2 transition"
          >
            <Search size={18} />
            Check Availability
          </button>

        </form>

        {message && (
          <p className="text-center text-green-600 text-sm mt-5">
            {message}
          </p>
        )}

      </div>

    </section>
  );
}

export default Booking;