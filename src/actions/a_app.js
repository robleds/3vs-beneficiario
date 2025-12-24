import get from "lodash/get";

import {
  SET_LOADER,
  CLEAR_LOADER,
  OPEN_SNACKBAR,
  CLOSE_SNACKBAR,
  CLEAN_SNACKBAR
} from "./types";

import { snackbarVariants } from "../components/Snackbar/snackbarVariants";

export const setLoader = () => ({
  type: SET_LOADER
});

export const clearLoader = () => ({
  type: CLEAR_LOADER
});

export const withLoader = async (promise, dispatch) => {
  try {
    dispatch(setLoader());
    const d = await promise();
    dispatch(clearLoader());
    return d;
  } finally {
    dispatch(clearLoader());
  }
};

export const openSnackbar = (
  message,
  variant = snackbarVariants.success
) => dispatch =>
  dispatch({ type: OPEN_SNACKBAR, payload: { message, variant } });

export const closeSnackbar = () => dispatch =>
  dispatch({ type: CLOSE_SNACKBAR });

export const cleanSnackbar = () => dispatch =>
  dispatch({ type: CLEAN_SNACKBAR });

export const openSnackbarError = (
  message = "Ocorreu algum erro, tente novamente!"
) => dispatch =>
  dispatch({
    type: OPEN_SNACKBAR,
    payload: { message, variant: snackbarVariants.error }
  });
