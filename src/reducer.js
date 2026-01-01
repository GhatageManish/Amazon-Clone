export const initialState = {
  basket: [],
  user: null,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "add to basket":
      return {
        ...state,
        basket: [...state.basket, action.item]
      };

    case "remove from basket":
      return {
        ...state,
        basket: state.basket.filter(item => item.id !== action.id)
      };

    case "set user":
      return { ...state, user: action.user }; // store user info

    case "sign out":
      return { ...state, user: null }; // remove user info


    default:
      return state;
  }
};

export default reducer;
