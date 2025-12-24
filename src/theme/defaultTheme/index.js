import { createMuiTheme } from "@material-ui/core/styles";
import palette from "./palette";
import typography from "./typography";
import overrides from "./overrides";
import spacing from "./spacing";

const defaultTheme = createMuiTheme({
  palette,
  typography,
  overrides,
  spacing
});

export default defaultTheme;
