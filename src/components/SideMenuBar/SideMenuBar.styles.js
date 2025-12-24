import styled from "styled-components";

import Drawer from "@material-ui/core/Drawer";
import MuiPaper from "@material-ui/core/Paper";
import { withTheme } from "@material-ui/core/styles";
import { spacing } from "../../theme/defaultTheme/spacing";

export const SideMenuBarWrapper = withTheme()(styled(MuiPaper).attrs({
  elevation: 8
})`
  position: absolute;
  width: ${spacing.sideMenuBar}px;
  height: calc(100% - ${spacing.appBar}px);
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.palette.primary.main};
`);

export const SideMenuBarDrawer = withTheme()(
  styled(Drawer).attrs(props => ({
    PaperProps: {
      style: {
        backgroundColor: props.theme.palette.primary.main,
        width: 240
      }
    }
  }))``
);
