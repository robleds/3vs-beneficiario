import React from "react";

import { withStyles } from "@material-ui/core";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { Button } from "react-bootstrap";

import { AddDependentFormStyles } from "./AddDependentForm.styles";
import AddDependent from "../../../components/forms/Dependent/AddDependent";
import { compose } from "recompose";
import { connect } from "react-redux";
import { registerDependent } from "../../../actions/a_auth";
import palette from "../../../theme/defaultTheme/palette";

function AddDependentForm({ classes, open, onClose, token, id, registerDependent }) {
  function handleSubmit({ name, rg, cpf, birthDay, email, cellphone, gender }) {
    const arrName = name.split(" ");

    const primeiroNome = arrName[0];
    const nomeMeio = arrName.slice(1, -1).join(" ");
    const ultimoNome = arrName[arrName.length - 1];

    const data = {
      token,
      dadosBeneficiario: {
        idTitular: id,
        primeiroNome,
        nomeMeio,
        ultimoNome,
        dataNascimento: birthDay,
        cpf,
        rg,
        sexo: gender,
        contato: {
          telefone2: cellphone.replace(/[^0-9.]/g, ""),
          email
        }
      }
    };

    registerDependent(data).then(onClose);
  }

  return (
    <Dialog open={open} classes={{ paper: classes.paper }} onClose={onClose}>
      <DialogTitle>Formulário de Cadastro</DialogTitle>
      <DialogContent>
        <AddDependent
          handleSubmit={handleSubmit}
          Actions={
            <DialogActions>
              <Button type="submit" style={{ backgroundColor: palette.primary.main, color: 'white' }}>Adicionar Dependente</Button>
            </DialogActions>
          }
        />
      </DialogContent>
    </Dialog>
  );
}

export default compose(
  withStyles(AddDependentFormStyles),
  connect(
    ({ auth }) => ({ token: auth.token, id: auth.user.id }),
    { registerDependent }
  )
)(AddDependentForm);
