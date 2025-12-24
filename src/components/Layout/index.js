import React, { useState } from "react";

import withWidth, { isWidthUp } from "@material-ui/core/withWidth";
import MenuIcon from "@material-ui/icons/Menu";

import { Content } from "./Layout.styles";
import SideMenuBar from "../SideMenuBar";
import AppBar from "../AppBar";

function Layout({ children, width }) {
  const [isDrawerOpen, setDrawer] = useState(false);

  function handleDrawer() {
    setDrawer(!isDrawerOpen);
  }

  return (
    <div>
      <AppBar onClick={handleDrawer} Icon={MenuIcon} />
      <SideMenuBar isDrawerOpen={isDrawerOpen} onClose={handleDrawer} />
      <Content withMargin={isWidthUp("md", width)}>{children}</Content>
    </div>
  );
}

export default withWidth()(Layout);
