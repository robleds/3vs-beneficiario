import React from "react";
import { Formik, Form } from "formik";

import Grid from "@material-ui/core/Grid";

import addDependentSchema from "./addDependent.schema";

import TextField from "../../../Form/TextField";
import MaskedTextField from "../../../Form/MaskedTextField";
import RadioField from "../../../Form/RadioField";
import { genderOptions } from "../../../Form/Options/gender";

function AddDependent({ handleSubmit, Actions }) {
  return (
    <Formik
      initialValues={{
        name: "",
        rg: "",
        cpf: "",
        birthDay: '',
        email: '',
        cellphone: '',
        gender: '',
      }}
      onSubmit={handleSubmit}
      validationSchema={addDependentSchema()}
      validateOnBlur={false}
      render={props => (
        <Form>
          <Grid container>
            <TextField name="name" label="Nome Completo" fullWidth />

            <MaskedTextField
              name="rg"
              label="RG"
              mask={[/\d/, /\d/, ".", /\d/, /\d/, /\d/, '.', /\d/, /\d/, /\d/, '-', /\d/]}
              fullWidth
            />

            <MaskedTextField
              name="cpf"
              label="CPF"
              mask={[/\d/, /\d/, /\d/, ".", /\d/, /\d/, /\d/, '.', /\d/, /\d/, /\d/, '-', /\d/, /\d/]}
              fullWidth
            />

            <MaskedTextField
              name="birthDay"
              label="Data de Nascimento"
              mask={[/\d/, /\d/, '/',  /\d/, /\d/, '/', /\d/, /\d/, /\d/, /\d/]}
              fullWidth
            />

            <TextField name="email" label="Email" type="email" fullWidth />

            <MaskedTextField
              name="cellphone"
              label="Celular"
              mask={['(', /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/]}
              fullWidth
            />
            
            <RadioField
              name="gender"
              label="Sexo"
              options={genderOptions}
            />

          </Grid>
          {Actions}
        </Form>
      )}
    />
  );
}

export default AddDependent;
