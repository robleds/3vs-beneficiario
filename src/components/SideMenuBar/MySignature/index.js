import React from "react";

import { withStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import ExpansionPanelDetails from "@material-ui/core/ExpansionPanelDetails";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";

import { ColumnWrapper } from "../../wrappers/ColumnWrapper";
import { RowWrapper } from "../../wrappers/RowWrapper";

const styles = {
  root: {
    margin: 0,
    color: "white"
  },
  subtitle: {
    fontWeight: "bold",
    paddingRight: 4
  },
  subtitleClick: {
    fontWeight: "bold",
    cursor: "pointer"
  }
};

function MySignature({ classes, status, paymentStatus, dueDate, planValue, disclaimer }) {
  function TextButton({ text, route }) {
    return (
      <Typography
        variant="subtitle1"
        className={classes.subtitleClick}
        onClick={() => disclaimer()}
      >
        {text}
      </Typography>
    );
  }

  const statusColor = status === 'Ativo' ? 'green' : 'red'
  const paymentStatusColor = paymentStatus === 'Adimplente' ? 'green' : 'red'

  return (
    <ExpansionPanel square>
      <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="h6">Minha Assinatura</Typography>
      </ExpansionPanelSummary>
      <ExpansionPanelDetails>
        <ColumnWrapper className={classes.root}>
          <RowWrapper>
            <Typography variant="subtitle1" className={classes.subtitle}>
              Conta:
            </Typography>
            <Typography variant="subtitle1" style={{ color: statusColor }}>{status}</Typography>
          </RowWrapper>

          <RowWrapper>
            <Typography variant="subtitle1" className={classes.subtitle}>
              Status:
            </Typography>
            <Typography variant="subtitle1" style={{ color: paymentStatusColor }}>{paymentStatus}</Typography>
          </RowWrapper>

          <RowWrapper>
            <Typography variant="subtitle1" className={classes.subtitle}>
              Vencimento:
            </Typography>
            <Typography variant="subtitle1">{dueDate}</Typography>
          </RowWrapper>

          <RowWrapper>
            <Typography variant="subtitle1" className={classes.subtitle}>
              Total a pagar:
            </Typography>
            <Typography variant="subtitle1">{planValue}</Typography>
          </RowWrapper>

          <RowWrapper>
            <TextButton text="Termos de Uso" route="/" />
          </RowWrapper>
        </ColumnWrapper>
      </ExpansionPanelDetails>
    </ExpansionPanel>
  );
}

export default withStyles(styles)(MySignature);
