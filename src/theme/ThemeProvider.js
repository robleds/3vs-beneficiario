import React from "react";
import JssProvider from "react-jss/lib/JssProvider";
import MuiThemeProvider from "@material-ui/core/styles/MuiThemeProvider";
import { createGenerateClassName, jssPreset } from "@material-ui/core/styles";
import { create } from "jss";

import defaultTheme from "./defaultTheme";

const generateClassName = createGenerateClassName();
const jss = create({
  ...jssPreset(),
  // We define a custom insertion point that JSS will look for injecting the styles in the DOM.
  insertionPoint: "jss-insertion-point"
});

function ThemeProvider({ children, theme = defaultTheme }) {
  return (
    <JssProvider jss={jss} generateClassName={generateClassName}>
      <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>
    </JssProvider>
  );
}

export default ThemeProvider;
