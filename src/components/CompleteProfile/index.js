import React from "react";
import { compose } from "recompose";
import { withStyles, Button } from "@material-ui/core";
import withWidth, { isWidthDown } from "@material-ui/core/withWidth";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";

import { CompleteProfileStyles } from "./CompleteProfile.styles";

import Steps from "./Steps";

function CompleteProfile({
  classes,
  width,
  open,
  onClose,
  hasCompleted,
  hasAddressRegistered,
  hasPhoto
}) {
  return (
    <Dialog
      open={open}
      classes={{ paper: classes.paper }}
      fullScreen={isWidthDown("xs", width)}
    >
      <DialogTitle>
        {hasCompleted ? "Perfil" : "Complete seu perfil"}
      </DialogTitle>
      <Button onClick={onClose} className={classes.closeButton}>
        Fechar
      </Button>
      <Steps
        hasCompleted={hasCompleted}
        hasAddressRegistered={hasAddressRegistered}
        hasPhoto={hasPhoto}
      />
    </Dialog>
  );
}

export default compose(
  withWidth(),
  withStyles(CompleteProfileStyles)
)(CompleteProfile);
