import React from "react";
import { useUserContext } from "./StateProvider"; // ✅ use context
import SubTotal from "./SubTotal";
import "./Checkout.css";

function Checkout() {
  const { state, dispatch } = useUserContext();
  const basket = state.basket;

  return (
    <div className="checkout">
      <div className="checked_left">
        <img
          className="checked_ad"
          src="https://images-na.ssl-images-amazon.com/images/G/02/UK_CCMP/TM/OCC_Amazon1._CB423492668_.jpg"
          alt="Ad"
        />
        <h2>Your Shopping Basket:</h2>

        {basket.length === 0 ? (
          <p>Your basket is empty.</p>
        ) : (
          basket.map((item) => (
            <div key={item.id} className="checkout_product">
              <img src={item.img1} alt={item.Text} />
              <div className="checkout_product_info">
                <p>{item.Text}</p>
                <p className="checkout_product_price">
                  <strong>₹{item.price}</strong>
                </p>
                <button
                  onClick={() =>
                    dispatch({ type: "remove from basket", id: item.id })
                  }
                >
                  Remove from Basket
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="checked_right">
        <SubTotal />
      </div>
    </div>
  );
}

export default Checkout;
