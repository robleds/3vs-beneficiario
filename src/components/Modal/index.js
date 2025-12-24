import React, { Fragment } from "react";

import Hidden from "@material-ui/core/Hidden";
import Dialog from "@material-ui/core/Dialog";
import DialogContent from "@material-ui/core/DialogContent";
import { withStyles, DialogTitle } from "@material-ui/core";

import AppBar from "../AppBar";

const styles = theme =>  ({
  content: {
    padding: theme.spacing.unit*2,
  },
})

function Modal({
  classes,
  children,
  open,
  onClose,
  title,
  Icon,
  onClick,
  ...props
}) {
  return (
    <Fragment>
      <Hidden xsDown>
        <Dialog open={open} onClose={onClose} {...props}>
          <DialogTitle>{title}</DialogTitle>
          <DialogContent>{children}</DialogContent>
        </Dialog>
      </Hidden>
      <Hidden smUp>
        <Dialog open={open} fullScreen {...props}>
          <AppBar title={title} Icon={Icon} onClick={onClick} />
          <DialogContent className={classes.content}>{children}</DialogContent>
        </Dialog>
      </Hidden>
    </Fragment>
  );
}

export default withStyles(styles)(Modal);
