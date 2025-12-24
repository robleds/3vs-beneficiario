import React, { Fragment } from "react";
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect
} from "react-router-dom";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import PropTypes from "prop-types";

// Conexão ao Redux
// import { history } from './store'
import { loadPage } from "./actions/a_dom";

// Páginas do Site
import Login from "./pages/auth/login";
import Forget from "./pages/auth/forget";
import Register from "./pages/auth/register";
import Dashboard from "./pages/dashboard/dashboard";
import History from "./pages/history/history";
import NewDashboard from "./pages/newDashboard";
import Consult from "./pages/scheduling/consult";
import FormSchedule from "./pages/scheduling/create";
import FormScheduleExam from "./pages/scheduling/exam";
import Medicines from "./pages/drugstore/vidalink";
import CardPharma from "./pages/drugstore/pharmaCard"
import { parseGetParams } from "./lib/url";
import OverdueAlert from "./components/OverdueAlert";

function isAuthenticated(auth) {
  if (typeof auth.expiresOn === "string") {
    var expiresOn;
    try {
      expiresOn = new Date(JSON.parse(auth.expiresOn));
    } catch (e) {
      expiresOn = new Date(auth.expiresOn);
    }
  } else var expiresOn = auth.expiresOn;

  if (Boolean(auth.token) && expiresOn - new Date() > 0) {
    return true;
  }
  return false;
}

export const PrivateRoute = ({ component: Component, auth: auth, ...rest }) => {
  const authenticated = isAuthenticated(auth);

  return (
    <Route
      {...rest}
      render={props =>
        // TODO: Deveríamos não apenas ver token, mas também ver idade do token.
        authenticated ? <Component {...props} /> : <Redirect to="/login" />
      }
    />
  );
};

PrivateRoute.propTypes = {
  component: PropTypes.func,
  auth: PropTypes.shape({
    token: PropTypes.string,
    expiresOn: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.instanceOf(Date)
    ])
  })
};
export class SiteRouter extends React.Component {
  // Cria um callback ao evento onLoad do DOM
  componentDidMount() {
    window.addEventListener("load", () => {
      let params = parseGetParams(window.location);
      this.props.loadPage(window.location.pathname, params);
    });
  }

  redirectIfAuthenticated = Component => () => {
    const { auth } = this.props;
    if (isAuthenticated(auth)) return <Redirect to="/new-dashboard" />;
    return <Component />;
  };

  render() {
    const BASENAME = process.env.NODE_ENV === 'development' ? '/' : '/plataforma/beneficiario';
    return (
      <Router basename={BASENAME}>
        <Fragment>
          <OverdueAlert />
          <Switch>
            <Route exact path="/" render={() => <Redirect to="/login" />} />
            <Route
              exact
              path="/login"
              render={this.redirectIfAuthenticated(Login)}
            />
            <Route
              exact
              path="/register"
              render={this.redirectIfAuthenticated(Register)}
            />
            <Route exact path="/forget" component={Forget} />
            <PrivateRoute
              exact
              path="/dashboard"
              component={Dashboard}
              auth={this.props.auth}
            />
            <PrivateRoute
              exact
              path="/history"
              component={History}
              auth={this.props.auth}
            />
            <PrivateRoute
              exact
              path="/new-dashboard"
              component={NewDashboard}
              auth={this.props.auth}
            />
            <PrivateRoute
              exact
              path="/consult/:id"
              component={Consult}
              auth={this.props.auth}
            />
            <PrivateRoute
              exact
              path="/create"
              component={FormSchedule}
              auth={this.props.auth}
            />
            <PrivateRoute
              exact
              path="/exam"
              component={FormScheduleExam}
              auth={this.props.auth}
            />
            <PrivateRoute
              exact
              path="/medicine"
              component={Medicines}
              auth={this.props.auth}
            />
             <PrivateRoute
              exact
              path="/pharmacard"
              component={CardPharma}
              auth={this.props.auth}
            />
          </Switch>
        </Fragment>
      </Router>
    );
  }
}

const mapStateToProps = state => {
  return {
    auth: state.auth
  };
};
const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      loadPage
    },
    dispatch
  );

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(SiteRouter);
