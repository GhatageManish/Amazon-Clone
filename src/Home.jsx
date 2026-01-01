import React from "react";
import "./Home.css";
import Product from "./Product";

function Home() {
  return (
    <div className="home">
      {/* Banner Image */}
      <div className="home_container">
        <img
          className="home_image"
          src="https://m.media-amazon.com/images/G/31/AmazonVideo/2021/X-site/MLP/TVOD/TVOD_MLP_Right.jpg"
          alt="Banner"
        />
      </div>

      {/* Product Rows */}
      <div className="home_row">
        <Product id={123} rating={2} Text="The Lean Startup: How Constant Innovation Creates Radically Successful Businesses" price={19.99} img1="https://images-na.ssl-images-amazon.com/images/I/71Swqqe7XAL._AC_SX466.jpg" />
        <Product id={432} rating={4} Text="The Lean Startup: How Constant Innovation Creates Radically Successful Businesses" price={29.99} img1="https://images-na.ssl-images-amazon.com/images/I/51Zymoq7UnL._AC_SX450.jpg" />
      </div>

      <div className="home_row">
        <Product id={1245} rating={2} Text="The Lean Startup: How Constant Innovation Creates Radically Successful Businesses" price={19.99} img1="https://images-na.ssl-images-amazon.com/images/I/71Swqqe7XAL._AC_SX466.jpg" />
        <Product rating={4} Text="The Lean Startup: How Constant Innovation Creates Radically Successful Businesses" price={39.99} img1="https://media.very.co.uk/i/very/P6LTG_SQ1_0000000071_CHARCOAL_SLf?$300*400_retinamobilex2s" />
        <Product rating={5} Text="The Lean Startup: How Constant Innovation Creates Radically Successful Businesses" price={49.99} img1="https://images-na.ssl-images-amazon.com/images/I/816ctt5WV5L._AC_SX385.jpg" />
      </div>

      <div className="home_row">
        <Product id={1890} rating={4} Text="The Lean Startup: How Constant Innovation Creates Radically Successful Businesses" price={29.99} img1="https://images-na.ssl-images-amazon.com/images/I/6125mFrzr6L._AC_SX355.jpg" />
      </div>
    </div>
  );
}

export default Home;
