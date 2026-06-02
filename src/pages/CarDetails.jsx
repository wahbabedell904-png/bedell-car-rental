import { useParams, Link } from "react-router-dom";
import { useContext } from "react";

import Layout from "../components/layout/Layout";
import cars from "../data/cars";

import { BookingContext } from "../context/BookingContext";

function CarDetails() {
  const { id } = useParams();

  const { booking, setBooking } =
    useContext(BookingContext);

  const car = cars.find(
    (vehicle) => vehicle.id === Number(id)
  );

  if (!car) {
    return (
      <Layout>
        <div className="py-20 text-center">
          <h1 className="text-4xl font-bold">
            Vehicle Not Found
          </h1>
        </div>
      </Layout>
    );
  }

  const similarCars = cars
    .filter(
      (vehicle) =>
        vehicle.type === car.type &&
        vehicle.id !== car.id
    )
    .slice(0, 3);

  const handleBooking = () => {
    setBooking({
      ...booking,
      car,
    });
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-16">

        <div className="grid lg:grid-cols-2 gap-12">

          <div>
            <img
              src={car.image}
              alt={car.name}
              className="w-full rounded-2xl shadow-xl"
            />
          </div>

          <div>
            <h1 className="text-5xl font-bold mb-4">
              {car.name}
            </h1>

            <p className="text-3xl font-bold text-blue-600 mb-8">
              ${car.price}/day
            </p>

            <div className="space-y-3 text-lg">
              <p>
                <strong>Brand:</strong> {car.brand}
              </p>

              <p>
                <strong>Type:</strong> {car.type}
              </p>

              <p>
                <strong>Seats:</strong> {car.seats}
              </p>

              <p>
                <strong>Transmission:</strong>{" "}
                {car.transmission}
              </p>

              <p>
                <strong>Fuel:</strong> {car.fuel}
              </p>
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-bold mb-4">
                Features
              </h2>

              <div className="grid grid-cols-2 gap-3">
                {car.features.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-gray-100 p-3 rounded-lg"
                  >
                    ✓ {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 bg-gray-100 p-6 rounded-xl">
              <h2 className="text-2xl font-bold mb-4">
                Specifications
              </h2>

              <div className="grid grid-cols-2 gap-4">
                <p>
                  <strong>Year:</strong> {car.year}
                </p>

                <p>
                  <strong>Engine:</strong> {car.engine}
                </p>

                <p>
                  <strong>Mileage:</strong> {car.mileage}
                </p>

                <p>
                  <strong>Fuel:</strong> {car.fuel}
                </p>
              </div>
            </div>

            <Link
              to="/booking"
              onClick={handleBooking}
              className="inline-block mt-10 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition"
            >
              Book Now
            </Link>
          </div>
        </div>

        <div className="mt-24">
          <h2 className="text-4xl font-bold mb-10">
            Similar Vehicles
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {similarCars.map((vehicle) => (
              <div
                key={vehicle.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg"
              >
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="text-xl font-bold">
                    {vehicle.name}
                  </h3>

                  <p className="text-blue-600 font-semibold mt-2">
                    ${vehicle.price}/day
                  </p>

                  <Link
                    to={`/cars/${vehicle.id}`}
                    className="inline-block mt-4 bg-slate-900 text-white px-4 py-2 rounded-lg"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </Layout>
  );
}

export default CarDetails;