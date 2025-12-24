import React from "react";

import { Image } from "react-bootstrap";
import MuiAppBar from "@material-ui/core/AppBar";
import Hidden from "@material-ui/core/Hidden";
import IconButton from "@material-ui/core/IconButton";
import withWidth from "@material-ui/core/withWidth";
import ArrowBackIcon from "@material-ui/icons/ArrowBack";

import Logo from "../../resources/logo.png";

import ProfileMenu from "./ProfileMenu";
import { clearState } from "./../../lib/storage";
import { Toolbar, RightSide } from "./AppBar.styles";
import { Typography } from "@material-ui/core";

function AppBar({ title, onClick, Icon = ArrowBackIcon }) {
  function logout() {
    clearState();
    window.location.reload();
  }

  return (
    <MuiAppBar
      position="static"
      style={{
        background:
          "linear-gradient(180deg, rgba(71, 164, 206, 1) 0%, rgba(71, 164, 206, 1) 0%, rgba(0, 101, 160, 1) 100%, rgba(0, 101, 160, 1) 100%)"
      }}
    >
      <Hidden smDown>
        <Toolbar>
          <Image src={Logo} height="60px" width="130px" />
          <RightSide>
            <ProfileMenu logout={logout} />
          </RightSide>
        </Toolbar>
      </Hidden>
      <Hidden mdUp>
        <Toolbar style={{ justifyContent: "center", color: "white" }}>
          <IconButton
            style={{ position: "absolute", left: 16 }}
            onClick={onClick}
          >
            <Icon style={{ color: "white" }} />
          </IconButton>

          {title ? (
            <Typography variant="h5" color="inherit">{title}</Typography>
          ) : (
            <Image src={Logo} height="60px" width="130px" />
          )}
        </Toolbar>
      </Hidden>
    </MuiAppBar>
  );
}

export default withWidth()(AppBar);
