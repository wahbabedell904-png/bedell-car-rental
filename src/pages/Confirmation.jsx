import { useContext } from "react";
import { Link } from "react-router-dom";

import Layout from "../components/layout/Layout";
import { BookingContext } from "../context/BookingContext";

function Confirmation() {
  const { booking } =
    useContext(BookingContext);

  if (!booking.car) {
    return (
      <Layout>
        <div className="text-center py-20">
          <h1 className="text-4xl font-bold">
            No Booking Found
          </h1>
        </div>
      </Layout>
    );
  }

  const pickup = new Date(
    booking.pickupDate
  );

  const dropoff = new Date(
    booking.returnDate
  );

  const days =
    booking.pickupDate &&
    booking.returnDate
      ? Math.max(
          1,
          Math.ceil(
            (dropoff - pickup) /
              (1000 * 60 * 60 * 24)
          )
        )
      : 1;

  const extras =
    (booking.insurance ? 20 : 0) +
    (booking.gps ? 10 : 0) +
    (booking.childSeat ? 5 : 0);

  const total =
    days * booking.car.price +
    days * extras;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-20">

        <div className="bg-white shadow-xl rounded-2xl p-10">

          <div className="text-center mb-10">
            <h1 className="text-5xl font-bold text-green-600">
              Booking Confirmed
            </h1>

            <p className="mt-4 text-gray-600">
              Your reservation has been successfully created.
            </p>
          </div>

          <div className="space-y-4">

            <p>
              <strong>Booking ID:</strong>{" "}
              {booking.bookingId}
            </p>

            <p>
              <strong>Vehicle:</strong>{" "}
              {booking.car.name}
            </p>

            <p>
              <strong>Customer:</strong>{" "}
              {booking.customer.fullName}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {booking.customer.email}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {booking.customer.phone}
            </p>

            <p>
              <strong>Pickup Date:</strong>{" "}
              {booking.pickupDate}
            </p>

            <p>
              <strong>Return Date:</strong>{" "}
              {booking.returnDate}
            </p>

            <p>
              <strong>Total Amount:</strong>{" "}
              ${total}
            </p>

            <p className="text-gray-500">
  Thank you for choosing Bedell Car Rental.
</p>

          </div>

          <Link
            to="/"
            className="block text-center mt-10 bg-blue-600 text-white py-4 rounded-lg"
          >
            Back To Home
          </Link>

        </div>

      </div>
    </Layout>
  );
}

export default Confirmation;