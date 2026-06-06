import React, { useState } from "react";

const Ticket_Booking = () => {
  const tickets = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const [booking, setBooking] = useState(0);
  const handlerClick = () => {
    setBooking((perv) => perv + 450);
  };

  const handlerClick_01 = () => {
    alert("ur ticket is canclled");
    setBooking(0);
  };
  return (
    <div>
      <div>
        <h1>Tick Booking</h1>
      </div>
      <div>
        <h1>Price:{booking}</h1>
        {tickets.map((ticket) => (
          <button
            key={ticket}
            style={{ margin: "5px", padding: "10px" }}
            onClick={handlerClick}
          >
            {ticket}
          </button>
        ))}
      </div>
      <div>
        <button onClick={handlerClick_01}>Cancle_my_Ticket</button>
      </div>
    </div>
  );
};

export default Ticket_Booking;
