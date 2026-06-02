import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import Layout from "../components/layout/Layout";
import { BookingContext } from "../context/BookingContext";

function Booking() {
  const { booking, setBooking } = useContext(BookingContext);
  const navigate = useNavigate();

  const car = booking.car;

  if (!car) {
    return (
      <Layout>
        <div className="py-20 text-center">
          <h1 className="text-4xl font-bold">
            No Vehicle Selected
          </h1>

          <p className="mt-4 text-gray-600">
            Please select a vehicle before making a booking.
          </p>
        </div>
      </Layout>
    );
  }

  const pickup = new Date(booking.pickupDate);
  const dropoff = new Date(booking.returnDate);

  const days =
    booking.pickupDate && booking.returnDate
      ? Math.max(
          1,
          Math.ceil(
            (dropoff - pickup) /
              (1000 * 60 * 60 * 24)
          )
        )
      : 1;

  const extrasPerDay =
    (booking.insurance ? 20 : 0) +
    (booking.gps ? 10 : 0) +
    (booking.childSeat ? 5 : 0);

  const total =
    days * car.price +
    days * extrasPerDay;

  const handleBookingSubmit = () => {
    if (
      !booking.customer.fullName ||
      !booking.customer.email ||
      !booking.customer.phone ||
      !booking.customer.license
    ) {
      alert("Please complete all customer information.");
      return;
    }

    if (!booking.pickupDate || !booking.returnDate) {
      alert("Please select pickup and return dates.");
      return;
    }

    const bookingId =
      "CR-" +
      Math.floor(
        100000 + Math.random() * 900000
      );

    setBooking({
      ...booking,
      bookingId,
    });

    navigate("/confirmation");
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold mb-10">
          Complete Your Booking
        </h1>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* LEFT SIDE */}
          <div className="lg:col-span-2 space-y-8">

            {/* Rental Information */}
            <div className="bg-white shadow-lg p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-6">
                Rental Information
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-medium">
                    Pickup Date
                  </label>

                  <input
                    type="date"
                    className="w-full border p-3 rounded-lg"
                    value={booking.pickupDate}
                    onChange={(e) =>
                      setBooking({
                        ...booking,
                        pickupDate: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">
                    Return Date
                  </label>

                  <input
                    type="date"
                    className="w-full border p-3 rounded-lg"
                    value={booking.returnDate}
                    onChange={(e) =>
                      setBooking({
                        ...booking,
                        returnDate: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>

            {/* Extras */}
            <div className="bg-white shadow-lg p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-6">
                Add Extras
              </h2>

              <div className="space-y-4">

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={booking.insurance}
                    onChange={(e) =>
                      setBooking({
                        ...booking,
                        insurance: e.target.checked,
                      })
                    }
                  />

                  <span>
                    Insurance (+$20/day)
                  </span>
                </label>

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={booking.gps}
                    onChange={(e) =>
                      setBooking({
                        ...booking,
                        gps: e.target.checked,
                      })
                    }
                  />

                  <span>
                    GPS Navigation (+$10/day)
                  </span>
                </label>

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={booking.childSeat}
                    onChange={(e) =>
                      setBooking({
                        ...booking,
                        childSeat: e.target.checked,
                      })
                    }
                  />

                  <span>
                    Child Seat (+$5/day)
                  </span>
                </label>

              </div>
            </div>

            {/* Customer Information */}
            <div className="bg-white shadow-lg p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-6">
                Customer Information
              </h2>

              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="border p-3 rounded-lg"
                  value={booking.customer.fullName}
                  onChange={(e) =>
                    setBooking({
                      ...booking,
                      customer: {
                        ...booking.customer,
                        fullName: e.target.value,
                      },
                    })
                  }
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="border p-3 rounded-lg"
                  value={booking.customer.email}
                  onChange={(e) =>
                    setBooking({
                      ...booking,
                      customer: {
                        ...booking.customer,
                        email: e.target.value,
                      },
                    })
                  }
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  className="border p-3 rounded-lg"
                  value={booking.customer.phone}
                  onChange={(e) =>
                    setBooking({
                      ...booking,
                      customer: {
                        ...booking.customer,
                        phone: e.target.value,
                      },
                    })
                  }
                />

                <input
                  type="text"
                  placeholder="Driver License Number"
                  className="border p-3 rounded-lg"
                  value={booking.customer.license}
                  onChange={(e) =>
                    setBooking({
                      ...booking,
                      customer: {
                        ...booking.customer,
                        license: e.target.value,
                      },
                    })
                  }
                />

              </div>
            </div>

          </div>

          {/* RIGHT SIDE SUMMARY */}
          <div className="bg-gray-100 p-6 rounded-xl h-fit sticky top-6">

            <img
              src={car.image}
              alt={car.name}
              className="rounded-lg mb-4 w-full"
            />

            <h2 className="text-2xl font-bold">
              {car.name}
            </h2>

            <p className="text-blue-600 font-bold mt-2">
              ${car.price}/day
            </p>

            <div className="mt-6 space-y-3">

              <p>
                <strong>Rental Days:</strong> {days}
              </p>

              <p>
                <strong>Vehicle Cost:</strong> $
                {days * car.price}
              </p>

              <p>
                <strong>Extras:</strong> $
                {days * extrasPerDay}
              </p>

              <hr />

              <p className="text-2xl font-bold">
                Total: ${total}
              </p>

            </div>

            <button
              onClick={handleBookingSubmit}
              className="w-full mt-6 bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition"
            >
              Complete Booking
            </button>

          </div>

        </div>
      </div>
    </Layout>
  );
}

export default Booking;