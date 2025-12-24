import React from "react";
import PropTypes from "prop-types";
import { Field } from "formik";

import { TextField as MuiTextField } from 'formik-material-ui';

import FormHelperText from "@material-ui/core/FormHelperText";

function TextField({ name, type, label, fullWidth, ...rest }) {
  return (
    <Field
      {...rest}
      name={name}
      type={type}
      label={label}
      component={MuiTextField}
      fullWidth={fullWidth}
      margin="normal"
      variant="outlined"
    />
  );
}

TextField.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
  fullWidth: PropTypes.bool
};

TextField.defaultProps = {
  fullWidth: false,
  type: "text"
};

export default TextField;
