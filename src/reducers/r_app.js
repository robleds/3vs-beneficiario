import { SET_LOADER, CLEAR_LOADER, OPEN_SNACKBAR, CLOSE_SNACKBAR, CLEAN_SNACKBAR } from "../actions/types";
import { snackbarVariants } from "../components/Snackbar/snackbarVariants";

const initialState = {
  isLoading: false,
  snackbar: {
    open: false,
    message: "",
    variant: snackbarVariants.error
  }
};

export default (state = initialState, action) => {
  switch (action.type) {
    case SET_LOADER:
      return {
        ...state,
        isLoading: true
      };
    case CLEAR_LOADER:
      return {
        ...state,
        isLoading: false
      };
    case OPEN_SNACKBAR:
      return {
        ...state,
        snackbar: {
          open: true,
          message: action.payload.message,
          variant: action.payload.variant
        }
      };
    case CLOSE_SNACKBAR:
      return {
        ...state,
        snackbar: {
          ...state.snackbar,
          open: false
        }
      };
    case CLEAN_SNACKBAR:
      return {
        ...state,
        snackbar: {
          ...initialState.snackbar
        }
      };
    default:
      return state;
  }
};
