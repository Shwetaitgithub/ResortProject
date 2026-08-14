import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Booking from "./sections/Booking";
import About from "./sections/About";
import Rooms from "./sections/Rooms";
import Amenities from "./sections/Amenities";
import Gallery from "./sections/Gallery";
import Offers from "./sections/Offers";
import Testimonials from "./sections/Testimonials";
import Location from "./sections/Location";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-800">

      <Navbar />

      <main>
        <Hero />
        <Booking />
        <About />
        <Rooms />
        <Amenities />
        <Gallery />
        <Offers />
        <Testimonials />
        <Location />
      </main>

      <Footer />

    </div>
  );
}

export default App;