import { combineReducers } from "redux";
import { routerReducer } from "react-router-redux";
import app from "./r_app";
import counter from "./r_counter";
import auth from "./r_auth";
import messages from "./r_messages";
import locations from "./r_location";
import map from "./r_map";
import specialties from "./r_specialties";
import neighborhoods from "./r_neighborhoods";
import laboratories from "./r_laboratories";
import profile from "./r_user";
import schedule from "./r_schedule";
import professionals from "./r_professionals";
import institutes from "./r_institutes";
import farmacias_vidalink from "./r_medicines";

export default combineReducers({
  routing: routerReducer,
  counter,
  auth,
  messages,
  locations,
  map,
  specialties,
  neighborhoods,
  laboratories,
  profile,
  schedule,
  professionals,
  institutes,
  farmacias_vidalink,
  app
});
