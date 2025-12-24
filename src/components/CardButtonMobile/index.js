import React from "react";
import classNames from "classnames";
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import ListItemText from "@material-ui/core/ListItemText";
import ListItemAvatar from "@material-ui/core/ListItemAvatar";
import Avatar from "@material-ui/core/Avatar";
import { withStyles } from "@material-ui/core/styles";
import Button from "@material-ui/core/Button";
import Typography from "@material-ui/core/Typography";
import Icon from "@material-ui/core/Icon";
import Close from "@material-ui/icons/Close";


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

function CardButtonMobile({
  title,
  icon,
  classes,
  wip,
  disabled,
  onClick,
  tooltip
}) {
  return (
    <React.Fragment>
      <List
        style={{ width: "100%", maxWidth: 360, backgroundColor: "#f2f2f2" }}
      >
        <ListItem onClick={disabled ? null : onClick} disabled={disabled}>
          <ListItemAvatar>
            <Avatar style={{ backgroundColor: "white" }}>
              <Button
                color="primary"
                onClick={disabled ? null : onClick}
                data-tip={tooltip}
              >
                {wip ? (
                  <Close />
                ) : (
                  <Icon className={classNames(classes.icon, `fa ${icon}`)} />
                )}
              </Button>
            </Avatar>
          </ListItemAvatar>

          <ListItemText
            disableTypography
            primary={
              <Typography
                className={classes.buttonText}
                variant="subtitle1"
                color="primary"
              >
                {title}
              </Typography>
            }
            secondary={<Typography>{tooltip}</Typography>}
          />
        </ListItem>
      </List>
    </React.Fragment>
  );
}

export default withStyles(styles)(CardButtonMobile);
