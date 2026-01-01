import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "./StateProvider"; // ✅ import context
import "./Signin.css";

function Signin() {
  const navigate = useNavigate();
  const { dispatch } = useUserContext(); // ✅ get dispatch to update user state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = (e) => {
    e.preventDefault();

    // For demo, we'll use the part before "@" as the user's name
    const userName = email.split("@")[0];

    // ✅ Update user state in context
    dispatch({
      type: "set user",
      user: {
        name: userName,
        email: email,
      },
    });

    navigate("/"); // Redirect to Home after sign in
  };

  return (
    <div className="signin">
      <div className="signin_container">
        <h1>Sign In</h1>
        <form onSubmit={handleSignIn}>
          <h5>Email</h5>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <h5>Password</h5>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="signin_button">
            Sign In
          </button>
        </form>
        <p>
          By signing-in you agree to our Terms & Conditions of Use & Sale.
        </p>
        <button
          className="signin_register"
          onClick={() => navigate("/register")}
        >
          Create your Amazon Account
        </button>
      </div>
    </div>
  );
}

export default Signin;
