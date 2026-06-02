import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Find Your Perfect Ride
        </h1>

        <p className="text-lg md:text-2xl text-gray-200 mb-8">
          Rent premium cars at affordable prices. Fast booking,
          flexible pickup locations, and exceptional service.
        </p>

        <p className="text-blue-400 font-semibold mb-4">
  Welcome to Bedell Car Rental
</p>

        <Link
          to="/cars"
          className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg text-lg font-semibold transition"
        >
          Explore Cars
        </Link>
      </div>
    </section>
  );
}

export default Hero;