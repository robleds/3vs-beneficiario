import React, { PureComponent, createRef } from "react";
import ReactDOM from "react-dom";
import PropTypes from "prop-types";
import { withStyles } from "@material-ui/core/styles";
import OutlinedInput from "@material-ui/core/OutlinedInput";
import InputLabel from "@material-ui/core/InputLabel";
import MenuItem from "@material-ui/core/MenuItem";
import FormControl from "@material-ui/core/FormControl";
import Select from "@material-ui/core/Select";

const styles = {
  formControl: {
    width: 150,
    margin: "0 8px"
  }
};

class OutilnedSelect extends PureComponent {
  InputLabelRef = createRef();
  state = {
    labelWidth: 0
  };

  componentDidMount() {
    this.setState({
      labelWidth: ReactDOM.findDOMNode(this.InputLabelRef).offsetWidth
    });
  }

  render() {
    const {
      classes,
      id,
      name,
      value,
      label,
      options,
      handleChange
    } = this.props;

    return (
      <FormControl variant="outlined" className={classes.formControl}>
        <InputLabel
          ref={ref => {
            this.InputLabelRef = ref;
          }}
          htmlFor={id}
        >
          {label}
        </InputLabel>
        <Select
          value={value}
          onChange={handleChange}
          input={
            <OutlinedInput
              labelWidth={this.state.labelWidth}
              name={name}
              id={id}
            />
          }
        >
          {options.map(o => (
            <MenuItem key={o.value} value={o.value}>{o.text}</MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  }
}

export default withStyles(styles)(OutilnedSelect);
