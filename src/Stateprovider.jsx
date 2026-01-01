import React, { createContext, useContext, useReducer } from "react";
import reducer, { initialState } from "./reducer";

export const UserContext = createContext();

export const StateProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <UserContext.Provider value={{ state, dispatch }}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook for easy access
export const useUserContext = () => useContext(UserContext);
