import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["Rooms", "#rooms"],
    ["Amenities", "#amenities"],
    ["Gallery", "#gallery"],
    ["Offers", "#offers"],
    ["Location", "#location"],
  ];

  return (
    <nav className="absolute top-0 left-0 right-0 z-50">

      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="h-24 flex items-center justify-between border-b border-white/20">

          {/* Logo */}

          <a href="#home" className="text-white">

            <p className="font-serif text-2xl tracking-wide">
              AZURE
            </p>

            <p className="text-[9px] tracking-[5px] text-amber-300 text-center">
              GRAND RESORT
            </p>

          </a>

          {/* Desktop Navigation */}

          <div className="hidden lg:flex items-center gap-8">

            {links.map(([name, link]) => (

              <a
                key={name}
                href={link}
                className="text-sm text-white/90 hover:text-amber-300 transition"
              >
                {name}
              </a>

            ))}

          </div>

          {/* Contact */}

          <div className="hidden md:flex items-center gap-5">

            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 text-white text-sm"
            >
              <Phone size={16} />
              +91 98765 43210
            </a>

            <a
              href="#booking"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 py-3 rounded-full text-sm font-semibold transition"
            >
              Book Your Stay
            </a>

          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {open && (

        <div className="lg:hidden bg-slate-950/95 backdrop-blur-xl">

          <div className="px-6 py-6 space-y-5">

            {links.map(([name, link]) => (

              <a
                key={name}
                href={link}
                onClick={() => setOpen(false)}
                className="block text-white hover:text-amber-300"
              >
                {name}
              </a>

            ))}

            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="block text-center bg-amber-500 text-slate-950 py-3 rounded-full font-semibold"
            >
              Book Your Stay
            </a>

          </div>

        </div>

      )}

    </nav>
  );
}

export default Navbar;