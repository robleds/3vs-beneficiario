import React from "react";
import {
  Button,
  FormControl,
  FormGroup,
  Grid,
  HelpBlock,
  Image,
  Row
} from "react-bootstrap";
import { connect } from "react-redux";
import { Link } from "react-router-dom";

import "./../../sass/login.scss";
import iconLogin from "./image/login-icon.png";
import { signIn } from "../../actions/a_auth";
import { clearState } from "./../../lib/storage";

import { VERSION } from "../../setup/config";

export class Login extends React.Component {
  constructor(props, context) {
    super(props, context);

    this.state = {
      // Declaração dos valores iniciais dos campos via props (melhora a testabilidade)
      fields: {
        email: props.email,
        password: props.password
      },
      errors: {},
      processing: false
    };
  }

  handleValidation = () => {
    let fields = this.state.fields;
    let errors = {};
    let formIsValid = true;

    //Email
    if (!fields["email"]) {
      formIsValid = false;
      errors["email"] = "Este campo não pode estar em branco.";
    }

    if (typeof fields["email"] !== "undefined") {
      // let emailValid = fields["email"].match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i);
      let emailValid = true;

      if (!emailValid) {
        formIsValid = false;
        errors["email"] = "Este campo não pode estar em branco.";
      }
    }

    //Password
    if (!fields["password"]) {
      formIsValid = false;
      errors["password"] = "Sua senha não pode estar em branco.";
    }

    this.setState({ errors: errors });
    return formIsValid;
  };

  contactSubmit = event => {
    clearState();
    event.preventDefault();
    if (this.handleValidation()) {
      let { email, password } = this.state.fields;
      this.setState({
        processing: true
      });
      return this.props.dispatch(signIn(email, password)).then(() => {
        console.log(this.props);
        if (this.props.token) {
          this.props.history.push("/dashboard");
        } else {
          let errors = this.state.errors;
          errors["email"] = "Usuário ou senha inválidos";
          this.setState({ errors: errors, processing: false });
        }
      });
    }
  };

  contactSubmitNew = event => {
    clearState();
    event.preventDefault();
    if (this.handleValidation()) {
      let { email, password } = this.state.fields;
      this.setState({
        processing: true
      });
      return this.props.dispatch(signIn(email, password)).then(() => {
        if (this.props.token) {
          this.props.history.push("/new-dashboard");
        } else {
          let errors = this.state.errors;
          errors["email"] = "Usuário ou senha inválidos";
          this.setState({ errors: errors, processing: false });
        }
      });
    }
  };

  handleChange = (field, e) => {
    let fields = this.state.fields;
    fields[field] = e.target.value;
    this.setState({ fields });
  };

  handleFocus = (field, e) => {
    let errors = this.state.errors;
    errors[field] = "";
    this.setState({ errors });
  };

  render() {
    return (
      <div id="login">
        <div className="bg-login" />
        <Grid>
          <Row>
            <div id="wrapper-form">
              <Image src={iconLogin} responsive className="icon-login" />
              <h2 className="title-login">Conecte-se</h2>
              <p className="text-login">
                <Link to="/register">Ainda não é cliente? Clique neste link para aderir.</Link>
              </p>
              <form className="form-login">
                <FormGroup
                  bsSize="lg"
                  controlId="formBasicEmail"
                  validationState={this.state.errors.email ? "error" : null}
                >
                  <FormControl
                    type="text"
                    value={this.state.fields["email"]}
                    placeholder="Nome de usuário"
                    onChange={e => this.handleChange("email", e)}
                    onFocus={() => this.handleFocus("email")}
                    style={{ paddingRight: 20 }}
                    // disabled={!this.props.online}
                  />
                  <FormControl.Feedback />
                  {this.state.errors["email"] && (
                    <HelpBlock>{this.state.errors["email"]}</HelpBlock>
                  )}
                </FormGroup>

                <FormGroup
                  bsSize="lg"
                  controlId="formBasicPassword"
                  validationState={this.state.errors.password ? "error" : null}
                >
                  <FormControl
                    type="password"
                    value={this.state.fields["password"]}
                    placeholder="Senha"
                    onChange={e => this.handleChange("password", e)}
                    onFocus={() => this.handleFocus("password")}
                    // disabled={!this.props.online}
                  />
                  <FormControl.Feedback />
                  {this.state.errors["password"] && (
                    <HelpBlock>{this.state.errors["password"]}</HelpBlock>
                  )}
                </FormGroup>

                {/* <Button
                                    type="submit"
                                    bsSize="lg"
                                    disabled={this.state.processing}
                                    className="w-100 button-login"
                                    onClick={this.contactSubmit}>
                                        <span>
                                            {this.state.processing ? 'ENTRANDO...' : 'ENTRAR'}
                                        </span>
                                </Button> */}
                <Button
                  type="submit"
                  bsSize="lg"
                  disabled={this.state.processing}
                  className="w-100 button-login"
                  onClick={this.contactSubmitNew}
                >
                  <span>
                    {this.state.processing ? "ENTRANDO..." : "ENTRAR"}
                    {/* {this.state.processing ? 'ENTRANDO...' : 'ENTRAR (novo dashboard)'} */}
                  </span>
                </Button>
              </form>
              <Link to="/forget" className="forgot-password">
                Esqueceu sua senha?
              </Link>
              <p className="version-text">{"version " + VERSION}</p>
            </div>
          </Row>
        </Grid>
      </div>
    );
  }
}

const mapStateToProps = state => ({
  //online: state.auth.online,
  token: state.auth.token
});

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      // attemptConnection,
      signIn
    },
    dispatch
  );

export default connect(mapStateToProps)(Login);
