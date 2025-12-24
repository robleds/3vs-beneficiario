import { compose } from "recompose";
import { connect } from "react-redux";

import Dashboard from "./newDashboard";

const mapStateToProps = state => ({});

const mapDispatchToProps = {};

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps
  )
)(Dashboard);
