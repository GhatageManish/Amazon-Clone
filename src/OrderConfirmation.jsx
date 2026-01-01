import React from "react";
import { Link } from "react-router-dom";
import "./OrderConfirmation.css"
function OrderConfirmation() {
  return (
    <div className="orderConfirmation">
      <h1>Thank you for your order!</h1>
      <p>Your payment was successful. Your items will be delivered soon.</p>
      <Link to="/">
        <button className="backHomeButton">Back to Home</button>
      </Link>
    </div>
  );
}

export default OrderConfirmation;
