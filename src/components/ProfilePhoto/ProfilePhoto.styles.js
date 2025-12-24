import { styled } from "../../lib/styled";

import avatarDefault from "./../../resources/avatar-user-default.png";
import { createElement } from "react";

export const Root = ({ avatar = avatarDefault, children }) =>
  createElement(
    styled("div")(theme => ({
      display: "flex",

      [theme.breakpoints.up("md")]: {
        minHeight: 256,
        width: "100%",
        alignItems: "flex-end",
        justifyContent: "center",
        backgroundImage: `url(${avatar})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "100%",
        color: theme.palette.white
      },
      [theme.breakpoints.down("sm")]: {
        paddingTop: 16,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-around",
        backgroundColor: theme.palette.white,
        color: theme.palette.black
      }
    })),
    { children }
  );

export const ProfilePhotoStyles = theme => ({
  progress: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-evenly",
    alignItems: "center",
    height: 60,
    width: "100%",
    [theme.breakpoints.up("md")]: {
      backgroundColor: "rgba(0,0,0, 0.3)"
    }
  },
  progressBar: {
    width: "80%"
  },
  completeProfile: {
    textDecoration: "underline",
    cursor: "pointer"
  },
  avatar: {
    height: 120,
    width: 120
  }
});
