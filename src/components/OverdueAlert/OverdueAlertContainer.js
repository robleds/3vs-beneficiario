import { compose } from "recompose";
import { connect } from "react-redux";
import get from "lodash/get";

import OverdueAlert from "./OverdueAlert";

const mapStateToProps = ({ auth }) => ({
  value: `Valor: R$ ${get(auth, 'user.vlrPlano', 0)},00`,
  paymentStatus: get(auth, "user.statusPagamento", 0),
  authenticated: auth.expiresOn && new Date(auth.expiresOn) - new Date() > 0
});

export default compose(connect(mapStateToProps))(OverdueAlert);
