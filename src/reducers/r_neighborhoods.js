import { GET_NEIGHBORHOODS, SIGNOUT, CLEAN_SCHEDULE } from "../actions/types";

const initialState = {};

export default (state = initialState, action) => {
  switch (action.type) {
    case SIGNOUT:
    case CLEAN_SCHEDULE:
      return initialState;
    case GET_NEIGHBORHOODS:
      return [...state, ...action.neighborhoods];
    default:
      return state;
  }
};
