import React from "react";
import { withRouter } from "react-router-dom";
import { withStyles } from "@material-ui/core/styles";

import Typography from "@material-ui/core/Typography";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import ExpansionPanelDetails from "@material-ui/core/ExpansionPanelDetails";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";

import { ColumnWrapper } from "../../wrappers/ColumnWrapper";
import { compose } from "recompose";
import MyDependents from "../MyDependents";

const styles = {
  root: {
    margin: 0
  },
  subtitle: {
    fontWeight: "bold",
    cursor: "pointer"
  }
};

function MyAccount({ classes, history, dependents }) {
  function TextButton({ text, route }) {
    return (
      <Typography
        variant="subtitle1"
        className={classes.subtitle}
        onClick={() => history.push(route)}
      >
        {text}
      </Typography>
    );
  }

  return (
    <ExpansionPanel square>
      <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
        {/* <Typography variant="h6">Minha Conta</Typography> */}
        <Typography variant="h6">Meus Dependentes</Typography>
      </ExpansionPanelSummary>
      <ExpansionPanelDetails>
        <ColumnWrapper className={classes.root}>
          {/* <TextButton text="Dados Pessoais" route="/" />
          <TextButton text="Alterar Senha" route="/" />
          <TextButton text="Extrato Financeiro" route="/" /> */}

          <MyDependents dependents={dependents} />
        </ColumnWrapper>
      </ExpansionPanelDetails>
    </ExpansionPanel>
  );
}

export default compose(
  withRouter,
  withStyles(styles)
)(MyAccount);
