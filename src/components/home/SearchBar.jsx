import { FaLocationDot } from "react-icons/fa6";
import { FaCalendarAlt } from "react-icons/fa";

function SearchBar() {
  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 -mt-16 relative z-20 max-w-6xl mx-auto">
      <form className="grid md:grid-cols-4 gap-4">
        {/* Location */}
        <div>
          <label className="block text-gray-700 mb-2">
            Pick-up Location
          </label>

          <div className="flex items-center border rounded-lg px-3">
            <FaLocationDot className="text-blue-600" />

            <input
              type="text"
              placeholder="Enter city"
              className="w-full p-3 outline-none"
            />
          </div>
        </div>

        {/* Pickup Date */}
        <div>
          <label className="block text-gray-700 mb-2">
            Pick-up Date
          </label>

          <div className="flex items-center border rounded-lg px-3">
            <FaCalendarAlt className="text-blue-600" />

            <input
              type="date"
              className="w-full p-3 outline-none"
            />
          </div>
        </div>

        {/* Return Date */}
        <div>
          <label className="block text-gray-700 mb-2">
            Return Date
          </label>

          <div className="flex items-center border rounded-lg px-3">
            <FaCalendarAlt className="text-blue-600" />

            <input
              type="date"
              className="w-full p-3 outline-none"
            />
          </div>
        </div>

        {/* Button */}
        <div className="flex items-end">
          <button
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Search Cars
          </button>
        </div>
      </form>
    </div>
  );
}

export default SearchBar;