import { connect } from "react-redux";

import Snackbar from "./Snackbar";
import { closeSnackbar } from "../../actions/a_app";

const mapStateToProps = ({ app }) => ({
  open: app.snackbar.open,
  message: app.snackbar.message,
  variant: app.snackbar.variant
});

const mapDispatchToProps = {
  closeSnackbar
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(Snackbar);
