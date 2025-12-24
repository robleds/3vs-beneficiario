import React, { PureComponent } from "react";

import { withStyles } from "@material-ui/core/styles";
import Button from "@material-ui/core/Button";
import palette from "../../../theme/defaultTheme/palette";

const styles = {
  root: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-evenly",
    height: 180,
    width: "100%",
    backgroundColor: palette.primary.light,
    margin: "32px 0px",
    padding: "0 12px",
    borderRadius: 8,
    border: "1px dashed #549FCB"
  }
};

class SideMenuOptions extends PureComponent {
  render() {
    const { classes } = this.props;

    return (
      <div className={classes.root}>
        <Button variant="contained" color="primary">
          CONSULTA
        </Button>
        <Button variant="contained">EXAME</Button>
        <Button variant="contained">TERAPIA</Button>
      </div>
    );
  }
}

export default withStyles(styles)(SideMenuOptions);
