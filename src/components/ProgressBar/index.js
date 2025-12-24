import React from "react";
import PropTypes from "prop-types";
import { withStyles } from "@material-ui/core/styles";

import Typography from "@material-ui/core/Typography";

const styles = theme => ({
  root: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: theme.palette.white,
    width: "100%",
    height: "16px",
    borderRadius: 6,
    position: 'relative',

    [theme.breakpoints.down("sm")]: {
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: theme.palette.primary.main
    }
  },
  progress: {
    height: "16px",
    backgroundColor: theme.palette.primary.main,
    borderRadius: 6,
  },
  percentText: {
    paddingRight: 8,
    position: 'absolute',
    right: 0,
  }
});

function ProgressBar({ classes, value }) {
  return (
    <div className={classes.root}>
      <div
        className={classes.progress}
        style={{
          width: `${value}%`
        }}
      />
      <Typography className={classes.percentText}>{value}%</Typography>
    </div>
  );
}

export default withStyles(styles)(ProgressBar);
