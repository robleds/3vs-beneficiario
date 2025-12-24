export const SET_LOADER = "app/SET_LOADER";
export const CLEAR_LOADER = "app/CLEAR_LOADER";

export const OPEN_SNACKBAR = `app/OPEN_SNACKBAR`;
export const CLOSE_SNACKBAR = `app/CLOSE_SNACKBAR`;
export const CLEAN_SNACKBAR = `app/CLEAN_SNACKBAR`;

export const ATTEMPT_CONNECTION = "auth/ATTEMPT_CONNECTION";
export const SIGNIN = "auth/3vs/SIGNIN";
export const SIGNOUT = "auth/SIGNOUT";
export const REGISTER_BENEFICIARIO = "auth/3vs/REGISTER_BENEFICIARIO";
export const REGISTER_DEPENDENT = "auth/3vs/REGISTER_DEPENDENT";
export const UNREGISTER_DEPENDENT = "auth/3vs/UNREGISTER_DEPENDENT";

export const INCREMENT_REQUESTED = "counter/INCREMENT_REQUESTED";
export const INCREMENT = "counter/INCREMENT";
export const DECREMENT_REQUESTED = "counter/DECREMENT_REQUESTED";
export const DECREMENT = "counter/DECREMENT";

export const LOAD_PAGE = "dom/LOAD_PAGE";

export const GEOCODE_ADDRESS = "map/GEOCODE_ADDRESS";

export const FARMACIAS_VIDALINK = "medicines/FARMACIAS_VIDALINK";
export const INDEX_SELECTED = "medicines/INDEX_SELECTED";

// Agendamento
// Observe que /3vs/ denota chamadas que precisam ou geram autenticação na 3VS
export const POST_PAYMENT = "schedule/3vs/POST_PAYMENT";
export const POST_RESERVATION = "schedule/3vs/POST_RESERVATION";
export const CANCEL_RESERVATION = "schedule/3vs/CANCEL_RESERVATION";
export const SEARCH_EXAMS = "schedule/3vs/SEARCH_EXAMS";
export const GET_SPECIALTIES = "schedule/3vs/GET_SPECIALTIES";
export const GET_NEIGHBORHOODS = "schedule/3vs/GET_NEIGHBORHOODS";
export const GET_LABORATORIES = "schedule/3vs/GET_LABORATORIES";
export const SELECT_PROFESSIONAL = "schedule/3vs/SELECT_PROFESSIONAL";
export const GET_PROFESSIONAL = "schedule/3vs/GET_PROFESSIONAL";
export const GET_PROFESSIONALS = "schedule/3vs/GET_PROFESSIONALS";
export const CLEAN_PROFESSIONALS = "schedule/3vs/CLEAN_PROFESSIONALS";
export const GET_INSTITUTES = "schedule/3vs/GET_INSTITUTES";
export const CLEAN_SCHEDULE = "schedule/3vs/CLEAN_SCHEDULE";
export const FETCH_SCHEDULE = "schedule/3vs/FETCH_SCHEDULE";
export const CANCEL_SCHEDULE = "schedule/3vs/CANCEL_SCHEDULE";
export const RESET_SCHEDULE = "schedule/3vs/RESET_SCHEDULE";
export const RESERVE_SCHEDULE = "schedule/3vs/RESERVE_SCHEDULE";
export const VALIDATOR_POST_RESERVATION =
  "schedule/3vs/VALIDATOR_POST_RESERVATION";
export const GET_PROFESSIONALS_SOLICITANTE =
  "schedule/3vs/GET_PROFESSIONALS_SOLICITANTE";
export const CONFIRM_EXAM = "schedule/3vs/CONFIRM_EXAM";

export const MEMBERSHIP_PAYMENT = "auth/MEMBERSHIP_PAYMENT";
export const UPDATE_ADDRESS = "auth/UPDATE_ADDRESS";
export const UPDATE_PHOTO = "auth/UPDATE_PHOTO";
