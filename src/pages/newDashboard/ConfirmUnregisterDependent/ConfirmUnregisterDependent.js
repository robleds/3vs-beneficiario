import React from "react";

import { withStyles } from "@material-ui/core";
import Dialog from "@material-ui/core/Dialog";
import Typography from "@material-ui/core/Typography";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { Button } from "react-bootstrap";
import { compose } from "recompose";
import { connect } from "react-redux";
import { unregisterDependent } from "../../../actions/a_auth";

const styles = theme => ({
  paper: {
    width: 800
  }
});

function ConfirmUnregisterDependent({
  classes,
  open,
  onClose,
  dependent,
  unregisterDependent
}) {
  function handleSubmit() {
    unregisterDependent(dependent.id, onClose);
  }

  return (
    <Dialog open={open} classes={{ paper: classes.paper }} onClose={onClose}>
      <DialogTitle>Deseja cancelar o registro deste usuário?</DialogTitle>
      <DialogContent>
        <Typography>Nome: {dependent.nome}</Typography>
        <Typography>RG: {dependent.rg}</Typography>
        <Typography>CPF: {dependent.cpf}</Typography>
      </DialogContent>

      <DialogActions>
        <Button type="button" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="button" onClick={handleSubmit}>
          Confirmar
        </Button>
      </DialogActions>
    </Dialog>
  );
}

const mapDispatchToProps = {
  unregisterDependent
};

export default compose(
  withStyles(styles),
  connect(
    null,
    mapDispatchToProps
  )
)(ConfirmUnregisterDependent);
