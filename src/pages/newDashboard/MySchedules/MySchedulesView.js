import React, { Component, Fragment } from "react";

import { withStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import Hidden from "@material-ui/core/Hidden";

import OutilnedSelect from "../../../components/Selects/OutlinedSelect";
import { typeOptions, orderOptions } from "./MySchedulesOptions";
import MySchedulesList from "./MySchedulesList";

const styles = theme => ({
  root: {
    display: "flex",
    flexDirection: "column",
    margin: 16,
    [theme.breakpoints.down("sm")]: {
      alignItems: "center"
    }
  },
  title: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    marginBottom: 4
  },
  row: {
    display: "flex",
    margin: "16px 0"
  }
});

class NySchedulesView extends Component {
  state = {
    type: typeOptions[0].value,
    orderBy: orderOptions[0].value
  };

  componentDidMount() {
    const { fetchSchedule } = this.props;
    fetchSchedule();
  }

  handleChange = event => {
    this.setState({ [event.target.name]: event.target.value });
  };

  renderFilters = () => {
    const { type, orderBy } = this.state;
    return (
      <Fragment>
        <OutilnedSelect
          id="type"
          name="type"
          label="Procedimentos"
          value={type}
          options={typeOptions}
          handleChange={this.handleChange}
        />

        {/* <OutilnedSelect
          id="orderBy"
          name="orderBy"
          label="Ordenação"
          value={orderBy}
          options={orderOptions}
          handleChange={this.handleChange}
        /> */}
      </Fragment>
    );
  };
  render() {
    const { classes, schedule } = this.props;
    const { type, orderBy } = this.state;

    return (
      <div className={classes.root}>
        <div className={classes.title}>
          <Typography color="primary" variant="h4">
            Marcações
          </Typography>

          <Hidden mdDown>{this.renderFilters()}</Hidden>
        </div>
        <Hidden lgUp>
          <div className={classes.row}>{this.renderFilters()}</div>
        </Hidden>

        <MySchedulesList
          schedule={schedule}
          typeFilter={type}
          orderBy={orderBy}
        />
      </div>
    );
  }
}

export default withStyles(styles)(NySchedulesView);
