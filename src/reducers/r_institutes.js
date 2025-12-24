import { GET_INSTITUTES, SIGNOUT, CLEAN_SCHEDULE } from "../actions/types";

const initialState = [];

export default (state = initialState, action) => {
  switch (action.type) {
    case CLEAN_SCHEDULE:
    case SIGNOUT:
      return initialState;
    case GET_INSTITUTES:
      return action.institutes;
    default:
      return state;
  }
};
