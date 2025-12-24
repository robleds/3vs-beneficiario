import React, { useState } from "react";
import { connect } from "react-redux";

import Grid from "@material-ui/core/Grid";

import Input from "../../../Form/Input";
import { updateAddress } from "../../../../actions/a_auth";

function AddressStep({ classes, children, updateAddress, nextStep, address }) {
  const [formValues, setFormValues] = useState({
    street: address.endereco,
    number: address.numero,
    neighborhood: address.bairro,
    city: address.cidade,
    state: address.uf,
    cep: address.cep,
    complement: address.complemento,
    reference: address.referencia
  });
  const [isFormChanged, setFormChanged] = useState(false);

  const formInputs = [
    {
      controlId: "street",
      placeholder: "Rua"
    },
    {
      controlId: "number",
      placeholder: "Número"
    },
    {
      controlId: "neighborhood",
      placeholder: "Bairro"
    },
    {
      controlId: "city",
      placeholder: "Cidade"
    },
    {
      controlId: "state",
      placeholder: "Estado"
    },
    {
      controlId: "cep",
      placeholder: "CEP",
      mask: "11111-111"
    },
    {
      controlId: "complement",
      placeholder: "Complemento"
    },
    {
      controlId: "reference",
      placeholder: "Referência"
    }
  ];

  function handleChange(e) {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
    setFormChanged(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isFormChanged) {
      const resp = await updateAddress(formValues);
    }
    nextStep();
  }

  function _renderFormItems() {
    return formInputs.map((input, idx) => (
      <Grid item xs={6} key={input.controlId}>
        <Input
          {...input}
          tabIndex={idx + 1}
          onChange={handleChange}
          value={formValues[input.controlId]}
        />
      </Grid>
    ));
  }

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={8}>
        {_renderFormItems()}
      </Grid>
      {children}
    </form>
  );
}

export default connect(
  ({ auth }) => ({
    address: auth.user.enderecoCadastrado
  }),
  { updateAddress }
)(AddressStep);
