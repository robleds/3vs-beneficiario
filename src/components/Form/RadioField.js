import React from "react";
import PropTypes from "prop-types";
import { Field } from "formik";

import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormControl from '@material-ui/core/FormControl';
import FormLabel from '@material-ui/core/FormLabel';

function RadioField({ name, label, options, ...rest }) {
  return (
    <Field {...rest} name={name}>
      {({ field, form }) => (
        <FormControl component="fieldset" margin="normal" error={!!form.errors[name]}>
          <FormLabel component="legend">{label}</FormLabel>
          <RadioGroup aria-label={name} name={name} {...field}>
            {options.map(o => (
              <FormControlLabel
                key={o.value}
                value={o.value}
                label={o.label}
                control={<Radio />}
              />
            ))}
          </RadioGroup>
          <FormHelperText>{form.errors[name]}</FormHelperText>
        </FormControl>
      )}
    </Field>
  );
}

RadioField.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired
};

export default RadioField;
