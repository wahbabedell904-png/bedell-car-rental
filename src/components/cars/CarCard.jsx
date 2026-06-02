import { Link } from "react-router-dom";

function CarCard({ car }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition">
      <img
        src={car.image}
        alt={car.name}
        className="h-56 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-bold">
          {car.name}
        </h3>

        <p className="text-gray-600 mt-2">
          {car.seats} Seats • {car.transmission}
        </p>

        <p className="text-gray-600">
          {car.fuel}
        </p>

        <div className="flex justify-between items-center mt-4">
          <span className="text-blue-600 text-xl font-bold">
            ${car.price}/day
          </span>

          <Link
            to={`/cars/${car.id}`}
            className="bg-slate-900 text-white px-4 py-2 rounded-lg"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CarCard;