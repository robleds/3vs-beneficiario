import React from "react";
import classNames from "classnames";
import ReactTooltip from "react-tooltip";

import { withStyles } from "@material-ui/core/styles";
import Button from "@material-ui/core/Button";
import Typography from "@material-ui/core/Typography";
import Icon from "@material-ui/core/Icon";
import Close from "@material-ui/icons/Close";
import palette from "../../theme/defaultTheme/palette";

const styles = {
  button: {
    margin: 2,
    padding: 0,
    height: 100,
    width: 100
  },
  disabled: {
    color: "lightgray"
  },
  icon: {
    padding: 8,
    height: 45,
    width: 45
  },
  buttonText: {
    paddingTop: 8
  }
};

function CardButton({ title, icon, classes, wip, disabled, onClick, tooltip }) {
  return (
    <React.Fragment>
      <ReactTooltip />
      <Button
        className={classNames(classes.button, disabled ? classes.disabled : "")}
        color="primary"
        variant="text"
        onClick={disabled ? null : onClick}
        data-tip={tooltip}
      >
        {wip ? (
          <Close />
        ) : (
          <Icon className={classNames(classes.icon, `fa ${icon}`)} />
        )}
        <Typography
          className={classes.buttonText}
          variant="subtitle1"
          color="inherit"
        >
          {title}
        </Typography>
      </Button>
    </React.Fragment>
  );
}

export default withStyles(styles)(CardButton);
