import React, { PureComponent } from "react";
import PropTypes from "prop-types";
import { withStyles } from "@material-ui/core/styles";

import Typography from "@material-ui/core/Typography";
import Button from "@material-ui/core/Button";
import ArrowDropDown from "@material-ui/icons/ArrowDropDown";
import ArrowDropUp from "@material-ui/icons/ArrowDropUp";
import { ProfileMenuStyles } from "./ProfileMenu.styles";
import { startCase } from "../../../lib/string";

class ProfileMenu extends PureComponent {
  state = {
    isOpen: false
  };

  static defaultProps = {
    logout: () => console.log('missing callback function')
  }

  toogleDropdown = () =>
    this.setState(prevState => ({ isOpen: !prevState.isOpen }));

  render() {
    const { classes, logout, name } = this.props;
    const { isOpen } = this.state;
    const count = 33;

    return (
      <div onClick={this.toogleDropdown} className={classes.root}>
        <Typography variant="body1" color="inherit">
          Olá, {startCase(name)}
        </Typography>
        {/* {isOpen ? <ArrowDropUp /> : <ArrowDropDown />}
        <Typography
          className={classes.notification}
          variant="caption"
          color="inherit"
        >
          {count}
        </Typography> */}
        <Button color="primary" variant="contained" onClick={logout} className={classes.button}>
          Sair
        </Button>
      </div>
    );
  }
}

ProfileMenu.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(ProfileMenuStyles)(ProfileMenu);
