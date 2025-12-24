import React from "react";
import { Formik, Form } from "formik";

import Grid from "@material-ui/core/Grid";

import paymentByCardSchema from "./paymentByCard.schema";

import TextField from "../../../Form/TextField";
import MaskedTextField from "../../../Form/MaskedTextField";

function PaymentByCard({ handleSubmit, Actions }) {
  return (
    <Formik
      initialValues={{
        name: "",
        cardNumber: "",
        expirationDate: "",
        securityCode: ""
      }}
      onSubmit={handleSubmit}
      validationSchema={paymentByCardSchema()}
      validateOnBlur={false}
      render={props => (
        <Form>
          <Grid container>
            <TextField name="name" label="Nome no Cartão" fullWidth />

            <MaskedTextField
              name="cardNumber"
              label="Números do Cartão"
              mask={[
                /\d/,
                /\d/,
                /\d/,
                /\d/,
                " ",
                /\d/,
                /\d/,
                /\d/,
                /\d/,
                " ",
                /\d/,
                /\d/,
                /\d/,
                /\d/,
                " ",
                /\d/,
                /\d/,
                /\d/,
                /\d/
              ]}
              fullWidth
            />
            <MaskedTextField
              name="expirationDate"
              label="Data de expiração"
              mask={[/\d/, /\d/, "/", /\d/, /\d/]}
              fullWidth
            />
            <TextField
              type="number"
              name="securityCode"
              label="Código de Segurança"
              fullWidth
            />
          </Grid>
          {Actions}
        </Form>
      )}
    />
  );
}

export default PaymentByCard;
