import React, { useState } from "react";
import { useUserContext } from "./StateProvider";
import { useNavigate } from "react-router-dom";
import "./Payment.css";

function Payment() {
  const { state, dispatch } = useUserContext();
  const navigate = useNavigate();

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // Here you can add actual payment integration later
    console.log("Payment Info:", { cardNumber, expiry, cvv });
    dispatch({ type: "clear basket" }); // Clear basket after order
    navigate("/order-confirmation"); // Redirect to OrderConfirmation
  };

  const total = state.basket.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="payment">
      <h2>Payment Page</h2>
      <div className="payment_container">
        <h3>Review Items</h3>
        {state.basket.map((item) => (
          <div key={item.id} className="payment_item">
            <img src={item.img1} alt={item.Text} />
            <div>
              <p>{item.Text}</p>
              <p>₹{item.price}</p>
            </div>
          </div>
        ))}

        <h3>Total: ₹{total.toFixed(2)}</h3>

        <form onSubmit={handlePlaceOrder} className="payment_form">
          <h4>Payment Details</h4>
          <input
            type="text"
            placeholder="Card Number"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Expiry MM/YY"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="CVV"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            required
          />
          <button type="submit">Place Order</button>
        </form>
      </div>
    </div>
  );
}

export default Payment;
