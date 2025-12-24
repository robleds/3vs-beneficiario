import { connect } from "react-redux";
import { compose } from "recompose";
import LoadingIndicator from "./LoadingIndicator";

const mapStateToProps = ({ app }) => ({
  isLoading: app.isLoading
});

export default compose(
  connect(mapStateToProps),
)(LoadingIndicator)