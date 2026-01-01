import React from "react";
import { NumericFormat } from "react-number-format";
import { useUserContext } from "./StateProvider";
import { useNavigate } from "react-router-dom";
import "./subTotal.css";

function SubTotal() {
  const { state } = useUserContext();
  const navigate = useNavigate();

  // Calculate subtotal dynamically
  const subtotal = state.basket.reduce((total, item) => total + item.price, 0);

  return (
    <div className='subTotal'>
      <NumericFormat
        value={subtotal}
        displayType={"text"}
        thousandSeparator={true}
        prefix={"₹"}
        decimalScale={2}
        renderText={(value) => (
          <>
            <p>
              Subtotal ({state.basket.length} items): <strong>{value}</strong>
            </p>
            <small className='subTotal_gift'>
              <input type="checkbox" />
              This order contains a gift
            </small>
            <br />
            <button
              type='button'
              style={{ backgroundColor: "orange" }}
              onClick={() => navigate("/payment")}
              disabled={state.basket.length === 0} // disable if basket is empty
            >
              Proceed to Checkout
            </button>
          </>
        )}
      />
    </div>
  );
}

export default SubTotal;
