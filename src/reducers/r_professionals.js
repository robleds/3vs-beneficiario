import {
  GET_PROFESSIONALS,
  GET_PROFESSIONAL,
  SELECT_PROFESSIONAL,
  POST_RESERVATION,
  SIGNOUT,
  GET_PROFESSIONALS_SOLICITANTE,
  POST_PAYMENT,
  CLEAN_PROFESSIONALS,
  CLEAN_SCHEDULE
} from "../actions/types";

const initialState = {
  professionals: [],
  selected: null
};
export default (state = initialState, action) => {
  switch (action.type) {
    case GET_PROFESSIONALS:
      return { ...state, professionals: action.professionals };
    case GET_PROFESSIONAL:
      return { ...state, selected: null };
    case SELECT_PROFESSIONAL:
      return { ...state, selected: action.professional };
    case GET_PROFESSIONALS_SOLICITANTE:
      return { ...state, selected: action.professional };
    case CLEAN_SCHEDULE:
    case CLEAN_PROFESSIONALS:
    case POST_RESERVATION:
    case POST_PAYMENT:
    case SIGNOUT:
      return initialState;
    default:
      return state;
  }
};
