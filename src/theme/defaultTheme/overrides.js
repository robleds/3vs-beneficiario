import palette from "./palette";
import { spacing } from "./spacing";

const overrides = {
  MuiAppBar: {
    root: {
      height: spacing.appBar,
      justifyContent: "center"
    }
  },
  MuiButton: {
    label: {
      display: "flex",
      flexDirection: "column"
    },
    containedPrimary: {
      backgroundColor: palette.primary.dark,
      color: palette.white
    }
  },
  MuiExpansionPanel: {
    root: {
      borderRadius: 0,
    },
    expanded: {
      margin: 0
    }
  },
  MuiExpansionPanelSummary: {
    root: {
      borderBottom: "1px solid rgba(0,0,0,.125)"
    }
  },
  MuiDialogActions: {
    root: {
      margin: 0,
    }
  }
};

export default overrides;
