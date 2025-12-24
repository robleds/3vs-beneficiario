import {
  GET_SPECIALTIES,
  SIGNOUT,
  CLEAN_SCHEDULE,
  SEARCH_EXAMS
} from "../actions/types";

const initialState = {
  consult: [],
  exam: []
};
export default (state = initialState, action) => {
  switch (action.type) {
    case CLEAN_SCHEDULE:
    case SIGNOUT:
      return initialState;
    case SEARCH_EXAMS:
      return {
        ...state,
        exam: action.exams
      };
    case GET_SPECIALTIES:
      return {
        ...state,
        consult: action.specialties.tiposEvento[0].especialidades,
        exam: action.specialties.tiposEvento[1].procedimentos
      };
    default:
      return state;
  }
};
