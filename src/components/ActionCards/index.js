import React from "react";
import { compose } from "recompose";
import { withRouter } from "react-router-dom";
import ReactTooltip from "react-tooltip";

import { withStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";

import { ColumnWrapper } from "../wrappers/ColumnWrapper";
import { RowWrapper } from "../wrappers/RowWrapper";
import Hidden from "@material-ui/core/Hidden";
import CardButton from "../CardButton";
import CardButtonMobile from "../CardButtonMobile";

import { ActionCardsStyles } from "./ActionCards.styles";

function ActionCards({ classes, history, title, cards }) {
  function _renderCard({ title, icon, link, disabled, tooltip }) {
    return (
      <React.Fragment>
      <Hidden smDown>
        <CardButton
          key={title}
          title={title}
          icon={icon}
          disabled={disabled}
          tooltip={tooltip}
          onClick={() => history.push(link)}
        />
      </Hidden>
      <Hidden mdUp>
      <CardButtonMobile
          key={title}
          title={title}
          icon={icon}
          disabled={disabled}
          tooltip={tooltip}
          onClick={() => history.push(link)}
        />
      </Hidden>
      </React.Fragment>
    );
  }
  return (
    <ColumnWrapper className={classes.root}>
      <ReactTooltip />
      <Typography color="primary" variant="h4" gutterBottom>
        {title}
      </Typography>
      <RowWrapper className={classes.buttonsWrapper}>
        {cards.map(_renderCard)}
      </RowWrapper>
    </ColumnWrapper>
  );
}

export default compose(withStyles(ActionCardsStyles), withRouter)(ActionCards);
