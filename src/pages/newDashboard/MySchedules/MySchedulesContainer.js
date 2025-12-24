import { compose } from "recompose";
import { connect } from "react-redux";

import MySchedulesView from "./MySchedulesView";

import {
  fetchSchedule
  // cancelSchedule,
  // getProfessional,
  // postReservation
} from "../../../actions/a_schedule";

const mapStateToProps = state => ({
  schedule: state.schedule.object
  // user: state.auth.user
  // isUserMadeByRegister: state.profile,
  // selectedProfessional: state.professionals.selected,
  // messages: state.messages
});

const mapDispatchToProps = {
  fetchSchedule
};

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps
  )
)(MySchedulesView);
