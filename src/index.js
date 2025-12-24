import React from "react";
import ReactDOM from "react-dom";
import { Provider } from "react-redux";

import store from "./store";
import SiteRouter from "./router";

import "bootstrap/dist/css/bootstrap.min.css";
import "./sass/global.scss";
import "./sass/main.scss";
import ThemeProvider from "./theme/ThemeProvider";
import OverdueAlert from "./components/OverdueAlert";
import LoadingIndicator from "./components/LoadingIndicator";
import Snackbar from "./components/Snackbar";

const target = document.querySelector("#index");

const Index = () => (
  <Provider store={store}>
    <ThemeProvider>
      <LoadingIndicator />
      <Snackbar />
      <SiteRouter />
    </ThemeProvider>
  </Provider>
);

ReactDOM.render(<Index />, target);
