import React, { useState } from "react";
import Grid from "@material-ui/core/Grid";

import Input from "../../../Form/Input";

function PreRegisterStep({ classes }) {
  const [formValues, setFormValues] = useState({});

  const formInputs = [
    {
      controlId: "name",
      placeholder: "Nome Completo"
    },
    {
      controlId: "email",
      placeholder: "Email"
    },
    {
      controlId: "birthDate",
      placeholder: "Data de nascimento"
    },
    {
      controlId: "phone",
      placeholder: "Tel. Celular"
    },
    {
      controlId: "cpf",
      placeholder: "CPF"
    },
    {
      controlId: "cep",
      placeholder: "CEP",
      mask: "11111-111"
    },
    {
      controlId: "gender",
      placeholder: "Sexo",
    },
    {
      controlId: "password",
      placeholder: "Senha",
    },
  ];

  function handleChange(e) {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  }

  function handleSubmit() {

  }

  function _renderFormItems() {
    return formInputs.map((input, idx) => (
      <Grid item xs={6} key={input.controlId}>
        <Input {...input} tabIndex={idx + 1} onChange={handleChange} />
      </Grid>
    ));
  }

  return (
    <Grid container spacing={8}>
      {_renderFormItems()}
    </Grid>
  );
}

export default PreRegisterStep;
