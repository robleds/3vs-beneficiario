import React from "react";
import { FormControl, FormGroup, ControlLabel } from "react-bootstrap";
import MaskedFormControl from "react-bootstrap-maskedinput";

function Input({ bsSize = "lg", controlId, label, value, ...FormControlProps }) {
  const FormControlPropsObj = {
    type: "text",
    name: controlId,
    ...FormControlProps
  };

  const Component = FormControlProps.mask ? MaskedFormControl : FormControl;

  return (
    <FormGroup bsSize={bsSize} controlId={controlId}>
      {label && <ControlLabel>{label}</ControlLabel>}
      <Component {...FormControlPropsObj} value={value} />
    </FormGroup>
  );
}

export default Input;
