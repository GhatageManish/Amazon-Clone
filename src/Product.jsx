import React from "react";
import { useUserContext } from "./StateProvider";
import "./Product.css";

function Product({ id, rating, img1, price, Text }) {
  const { dispatch } = useUserContext();

  const addToBasket = () => {
    dispatch({
      type: "add to basket",
      item: { id, Text, price, img1 }
    });
  };

  return (
    <div className="product">
      <div className="product_info">
        <p>{Text}</p>
        <p className="product_price">
          <small>$</small>
          <strong>{price}</strong>
        </p>
        <div className="product_rating">
          {Array(rating).fill().map((_, i) => <p key={i}>⭐</p>)}
        </div>
      </div>
      <img src={img1} alt="Product" />
      <button onClick={addToBasket}>ADD TO BASKET</button>
    </div>
  );
}

export default Product;

