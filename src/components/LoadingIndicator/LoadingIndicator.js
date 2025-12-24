import React from "react";
import PropTypes from "prop-types";

import { withStyles } from "@material-ui/core/styles";
import CircularProgress from "@material-ui/core/CircularProgress";

const styles = theme => ({
  root: {
    zIndex: 10000,
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  progress: {

  }
});

function LoadingIndicator({ classes, isLoading }) {
  if (!isLoading) return null;

  return (
    <div className={classes.root}>
      <CircularProgress className={classes.progress} size="10vw" />
    </div>
  );
}

LoadingIndicator.propTypes = {
  classes: PropTypes.object.isRequired,
  isLoading: PropTypes.bool.isRequired
};

export default withStyles(styles)(LoadingIndicator);
