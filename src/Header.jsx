import React from "react";
import { MdSearch, MdShoppingBasket } from "react-icons/md";
import { Link } from "react-router-dom";
import { useUserContext } from "./Stateprovider";
import "./Header.css";

function Header() {
  const { state, dispatch } = useUserContext();

  const handleSignOut = () => {
    dispatch({ type: "sign out" });
  };

  return (
    <div className="header">
      <Link to="/">
        <img
          className="header_logo"
          src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
          alt="logo"
        />
      </Link>

      <div className="header_search">
        <input type="text" className="header_searchInput" />
        <MdSearch className="header_searchIcon" />
      </div>

      <div className="header_nav">
        {/* Sign In / Guest Name */}
        {state.user ? (
          <div className="header_option" onClick={handleSignOut} style={{ cursor: "pointer" }}>
            <span className="header_optionOne">Hello, {state.user.name}</span>
            <span className="header_optionTwo">Sign Out</span>
          </div>
        ) : (
          <Link to="/signin" className="header_link">
            <div className="header_option">
              <span className="header_optionOne">Hello Guest</span>
              <span className="header_optionTwo">Sign In</span>
            </div>
          </Link>
        )}

        <div className="header_optionBasket">
          <Link to="/check">
            <MdShoppingBasket />
          </Link>
          <span className="header_optionLineTwo header_basketCount">
            {state.basket.length}
          </span>
        </div>
      </div>
    </div>
  );
}


export default Header;
