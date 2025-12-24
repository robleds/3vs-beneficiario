export const ActionCardsStyles = theme => ({
  root: {
    margin: 16,
    color: "white",
    [theme.breakpoints.down("sm")]: {
      alignItems: "center"
    }
  },
  buttonsWrapper: {
    display: "flex",
    flexWrap: "wrap",
    [theme.breakpoints.down("sm")]: {
      justifyContent: "space-around"
    }
  }
});
