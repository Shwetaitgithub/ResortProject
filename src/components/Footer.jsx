import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo / About */}

          <div>

            <a href="#home" className="inline-block">

              <p className="font-serif text-3xl tracking-wide">
                AZURE
              </p>

              <p className="text-[9px] tracking-[5px] text-amber-400">
                GRAND RESORT
              </p>

            </a>

            <p className="text-slate-400 mt-6 leading-relaxed">
              A place where luxury meets nature and every
              stay becomes a beautiful memory.
            </p>

            {/* Social Media */}

            <div className="flex gap-3 mt-6">

              {/* Instagram */}

              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 hover:text-slate-950 transition font-bold"
              >
                <span className="text-sm">
                  IG
                </span>
              </a>

              {/* Facebook */}

              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 hover:text-slate-950 transition font-bold"
              >
                <span className="text-sm">
                  f
                </span>
              </a>

              {/* X */}

              <a
                href="#"
                aria-label="X"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 hover:text-slate-950 transition font-bold"
              >
                <span className="text-sm">
                  X
                </span>
              </a>

            </div>

          </div>

          {/* Explore */}

          <div>

            <h3 className="font-semibold text-lg">
              Explore
            </h3>

            <div className="space-y-3 mt-5">

              <a
                href="#home"
                className="block text-slate-400 hover:text-amber-400 transition"
              >
                Home
              </a>

              <a
                href="#rooms"
                className="block text-slate-400 hover:text-amber-400 transition"
              >
                Rooms & Suites
              </a>

              <a
                href="#amenities"
                className="block text-slate-400 hover:text-amber-400 transition"
              >
                Amenities
              </a>

              <a
                href="#gallery"
                className="block text-slate-400 hover:text-amber-400 transition"
              >
                Gallery
              </a>

              <a
                href="#offers"
                className="block text-slate-400 hover:text-amber-400 transition"
              >
                Special Offers
              </a>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="font-semibold text-lg">
              Contact Us
            </h3>

            <div className="space-y-5 mt-5">

              <div className="flex gap-3">

                <MapPin
                  size={19}
                  className="text-amber-400 shrink-0 mt-1"
                />

                <p className="text-slate-400">
                  Lakeside Road,
                  <br />
                  Maharashtra, India
                </p>

              </div>

              <div className="flex gap-3">

                <Phone
                  size={19}
                  className="text-amber-400 shrink-0"
                />

                <a
                  href="tel:+919876543210"
                  className="text-slate-400 hover:text-amber-400 transition"
                >
                  +91 98765 43210
                </a>

              </div>

              <div className="flex gap-3">

                <Mail
                  size={19}
                  className="text-amber-400 shrink-0"
                />

                <a
                  href="mailto:stay@azuregrand.com"
                  className="text-slate-400 hover:text-amber-400 transition"
                >
                  stay@azuregrand.com
                </a>

              </div>

            </div>

          </div>

          {/* Newsletter */}

          <div>

            <h3 className="font-semibold text-lg">
              Stay Connected
            </h3>

            <p className="text-slate-400 mt-5 leading-relaxed">
              Subscribe for exclusive offers, travel inspiration
              and resort updates.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for subscribing!");
              }}
              className="flex mt-5"
            >

              <input
                type="email"
                required
                placeholder="Your email"
                className="min-w-0 flex-1 bg-white/5 border border-white/10 rounded-l-xl px-4 py-3 outline-none focus:border-amber-500 text-white placeholder:text-slate-500"
              />

              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 rounded-r-xl font-semibold transition"
              >
                Join
              </button>

            </form>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}

      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between gap-3 text-sm text-slate-500">

          <p>
            © 2026 Azure Grand Resort. All rights reserved.
          </p>

          <div className="flex gap-5">

            <a
              href="#"
              className="hover:text-amber-400 transition"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="hover:text-amber-400 transition"
            >
              Terms & Conditions
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;