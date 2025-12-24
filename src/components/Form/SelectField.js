import React, { Component, Fragment } from "react";
import ReactDOM from "react-dom";

import { Field } from "formik";

import FormControl from "@material-ui/core/FormControl";
import Select from "@material-ui/core/Select";
import MenuItem from "@material-ui/core/MenuItem";
import InputLabel from "@material-ui/core/InputLabel";
import OutlinedInput from "@material-ui/core/OutlinedInput";
import FormHelperText from "@material-ui/core/FormHelperText";

class SelectField extends Component {
  state = {
    labelWidth: 0
  };

  componentDidMount() {
    this.setState({
      labelWidth: ReactDOM.findDOMNode(this.InputLabelRef).offsetWidth
    });
  }

  render() {
    const { labelWidth } = this.state;
    const { name, label, options } = this.props;

    return (
      <Field id={name} name={name} label={label}>
        {({ field, form: { errors } }) => {
          const error = errors[field.name]
          const hasError = !!error

          return (
            <FormControl error={hasError}>
              <InputLabel
                ref={ref => {
                  this.InputLabelRef = ref;
                }}
                htmlFor={field.name}
              >
                {label}
              </InputLabel>

              <Select
                {...field}
                input={
                  <OutlinedInput
                    labelWidth={labelWidth}
                    name={field.name}
                    id={field.name}
                  />
                }
              >
                {options.map((option, index) => (
                  <MenuItem key={index} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>

              <FormHelperText>{error}</FormHelperText>
            </FormControl>
          );
        }}
      </Field>
    );
  }
}

export default SelectField;
