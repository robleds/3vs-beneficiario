import React from "react";

import { withStyles } from "@material-ui/core/styles";
import Button from "@material-ui/core/Button";
import Typography from "@material-ui/core/Typography";

const styles = {
  root: {
    width: "100%",
    display: "flex",
    justifyContent: "space-evenly",
    alignItems: "center",
    margin: "8px 0"
  },
  textWrapper: {
    display: "flex",
    flexDirection: "column"
  }
};

function ProfileScore({ classes }) {
  return (
    <div className={classes.root}>
      <p>Coracao</p>
      <div className={classes.textWrapper}>
        <Typography>0 pontos</Typography>
        <Typography variant="caption" style={{ fontStyle: "italic" }}>
          atualizado em 13/11/18
        </Typography>
      </div>
      <Button variant="contained" color="primary">
        VER
      </Button>
    </div>
  );
}

export default withStyles(styles)(ProfileScore);
