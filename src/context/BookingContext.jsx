import { createContext, useState } from "react";

export const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [booking, setBooking] = useState({
    car: null,

    pickupDate: "",
    returnDate: "",

    insurance: false,
    gps: false,
    childSeat: false,

    bookingId: "",

    customer: {
      fullName: "",
      email: "",
      phone: "",
      license: "",
    },
  });

  return (
    <BookingContext.Provider
      value={{
        booking,
        setBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}