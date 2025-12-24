import React from "react";
import PropTypes from "prop-types";

import { Field } from "formik";
import { TextField } from 'formik-material-ui';
import TextMask from "./TextMask";

function MaskedTextField({
  name,
  type,
  label,
  fullWidth,
  onChange,
  placeholderChar,
  mask
}) {
  return (
    <Field
      id={name}
      name={name}
      type={type}
      label={label}
      fullWidth={fullWidth}
      onChange={onChange}
      component={TextField}
      InputProps={{
        inputComponent: TextMask
      }}
      inputProps={{
        placeholderChar,
        mask
      }}
      margin="normal"
      variant="outlined"
    />
  );
}

MaskedTextField.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  mask: PropTypes.array.isRequired,
  type: PropTypes.string,
  fullWidth: PropTypes.bool,
  placeholderChar: PropTypes.string
};

MaskedTextField.defaultProps = {
  fullWidth: false,
  type: "text",
  placeholderChar: "\u2000"
};

export default MaskedTextField;
