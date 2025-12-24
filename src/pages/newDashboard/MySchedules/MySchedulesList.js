import React, { Component } from "react";
import { connect } from "react-redux";

import { withStyles } from "@material-ui/core/styles";
import CardItem from "../../../components/CardItem";
import { Schedule } from "../../../entities/Schedule";

const styles = {
  root: {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#F2F2F2",
    border: "1px dashed #549FCB",
    borderRadius: 6,
    padding: 8,
    height: 600,
    width: "100%",
    overflowY: "auto"
  }
};

class MySchedulesList extends Component {
  renderItems = () => {
    const { schedule, typeFilter, orderBy } = this.props;

    if (schedule && schedule.length > 0)
      return new Schedule(schedule, typeFilter, orderBy).events.map(s => (
        <CardItem key={s.id} {...s} startAddress={this.props.startAddress} />
      ));
  };
  render() {
    const { classes } = this.props;
    return <div className={classes.root}>{this.renderItems()}</div>;
  }
}

const mapStateToProps = ({ auth }) => ({
  startAddress: auth.user.enderecoCadastrado.cep
});

export default connect(mapStateToProps)(withStyles(styles)(MySchedulesList));
