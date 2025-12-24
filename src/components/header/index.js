import React, { PureComponent } from "react";

import { Image } from "react-bootstrap";
import AppBar from "@material-ui/core/AppBar";

import Logo from "../../resources/logo.png";
import { clearState } from './../../lib/storage';

import ProfileMenu from "./ProfileMenu";

import { Toolbar, RightSide } from "./header.styles";

class Header extends PureComponent {

  logout = () => {
    console.log('exit')
    clearState();
    window.location.reload();
  }

  render() {
    return (
      <AppBar
        position="static"
        style={{
          background:
            "linear-gradient(180deg, rgba(71, 164, 206, 1) 0%, rgba(71, 164, 206, 1) 0%, rgba(0, 101, 160, 1) 100%, rgba(0, 101, 160, 1) 100%)"
        }}
      >
        <Toolbar>
          <Image src={Logo} height="60px" width="130px" />
          <RightSide>
            <ProfileMenu logout={this.logout} />
          </RightSide>
        </Toolbar>
      </AppBar>
    );
  }

}

export default Header;
