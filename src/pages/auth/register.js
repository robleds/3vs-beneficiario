import React from "react";
import {
  Button,
  FormControl,
  FormGroup,
  Grid,
  HelpBlock,
  Image,
  Row,
  Checkbox,
  Radio,
  Dimensions
} from "react-bootstrap";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import InputMask from "react-input-mask";
import Disclaimer from "./../../components/disclaimer";
import "./../../sass/register.scss";
import iconLogin from "./image/register-icon.png";
import { attemptConnection, signIn, register } from "../../actions/a_auth";
import { clearState } from "./../../lib/storage";
import MaskedFormControl from "react-bootstrap-maskedinput";
import Alert from "./../../components/alert";
import { validaCPF } from "./../../lib/utils";
import { VERSION } from "../../setup/config";
import { COPYFILE_FICLONE_FORCE } from "constants";
import SearchAddress from "../../webservices/search_address"

export class Register extends React.Component {
  constructor(props, context) {
    super(props, context);

    window.addEventListener("resize", this._onResize);
    
    this.state = {
      // Declaração dos valores iniciais dos campos via props (melhora a testabilidade)
      fields: {
        nome: props.nome,
        nascimento: props.nascimento,
        cpf: props.cpf,
        email: props.email,
        celular: props.celular,
        cep: props.cep,
        password: props.password,
        cidade: props.cidade,
        uf: props.uf,
        endereco: props.endereco,
        numero: props.numero,
        sexo: "M"
      },
      isDisclaimerAgreed: false,
      openDisclaimer: false,
      errors: {},
      processing: false,
      openAlert: false
    };
  }

  _onResize = () => {
    this.isMobile = this._isMobile;
  };

  get _isMobile() {
    return window.innerWidth < 767 ? true : false;
  }

  componentDidMount() {
    this.props.dispatch(this._onResize);

  }

  componentWillUnmount() {
    window.removeEventListener("resize", this._onResize);
  }

  handleValidation = () => {
    let fields = this.state.fields;
    let disclaimer = this.state.isDisclaimerAgreed;
    let errors = {};
    let formIsValid = true;
    let cpfForCheck = fields["cpf"].replace(".", "");
    cpfForCheck = cpfForCheck.replace(".", "");
    cpfForCheck = cpfForCheck.replace("-", "");

    //Nome
    if (!fields["nome"]) {
      formIsValid = false;
      errors["nome"] = "Preencha corretamente";
    }

    //Nascimento
    if (!fields["nascimento"]) {
      formIsValid = false;
      errors["nascimento"] = "Preencha corretamente";
    }

    //CPF
    if (!fields["cpf"] || !validaCPF(cpfForCheck)) {
      formIsValid = false;
      errors["cpf"] = "Preencha corretamente";
    }

    //Email
    if (!fields["email"]) {
      formIsValid = false;
      errors["email"] = "Entre com um endereço de email válido.";
    }

    //Celular
    if (!fields["celular"]) {
      formIsValid = false;
      errors["celular"] = "Preencha corretamente";
    }

    //CEP
    if (!fields["cep"]) {
      formIsValid = false;
      errors["cep"] = "Preencha corretamente";
    }

    //Cidade
    if (!fields["cidade"]) {
      formIsValid = false;
      errors["cidade"] = "Preencha corretamente";
    }

    //Endereco
    if (!fields["endereco"]) {
      formIsValid = false;
      errors["endereco"] = "Preencha corretamente";
    }

    //Numero
    if (!fields["numero"]) {
      formIsValid = false;
      errors["numero"] = "Preencha corretamente";
    }

    //Estado
    if (!fields["uf"]) {
      formIsValid = false;
      errors["uf"] = "Preencha corretamente";
    }

    //Password
    if (!fields["password"]) {
      formIsValid = false;
      errors["password"] = "Sua senha não pode estar em branco.";
    }

    //Disclaimer
    if (!disclaimer) {
      formIsValid = false;
      errors["disclaimer"] = "Você precisa ler os termos de uso.";
    }

    this.setState({ errors: errors });
    return formIsValid;
  };

  contactSubmit = event => {
    event.preventDefault();
    if (this.handleValidation()) {
      clearState();
      this.setState({
        processing: true
      });

      let {
        nome,
        nascimento,
        cpf,
        sexo,
        email,
        celular,
        cep,
        cidade,
        uf,
        endereco,
        numero,
        password
      } = this.state.fields;

      
      const nomeArray = nome.split(" ");

      const primeiroNome = nomeArray[0];
      const nomeMeio = nomeArray.slice(1, -1).join(" ");
      const ultimoNome = nomeArray[nomeArray.length - 1];
      const subEstipulante_in = 'orig' in this.props.locations.params ? 
                                Number(this.props.locations.params.orig) : 0

      let params = {
        // "token": this.props.token,
        dadosBeneficiario: {
          subEstipulante: subEstipulante_in,
          primeiroNome,
          nomeMeio,
          ultimoNome,
          dataNascimento: nascimento,
          cpf,
          rg: "0",
          sexo,
          titular: 0,
          login: email,
          senha: password,
          contato: {
            telefone1: "",
            telefone2: celular.replace(/[^0-9.]/g, ""),
            email
          },
          dadosEndereco: {
            cep: cep.replace(/[^0-9.]/g, ""),
            cidade,
            uf,
            bairro: "",
            tipoEndereco: "1",
            tipoLogradouro: "",
            endereco,
            numero,
            complemento: "",
            referencia: "",
            latitude: "0",
            longitude: "0"
          }
        }
      };

      // console.log('submit >>>>>', params);
      return this.props
        .dispatch(signIn("3vs", "1234", true))
        .then(token => {
          // console.log('system signIn success', this.props.token);
          params = {
            ...params,
            token
          };
          return this.props
            .dispatch(register(params))
            .then(() => {
              // this.setState({openAlert:true});
              // console.log('register success', this.props.isUserMadeByRegister);
              return this.props
                .dispatch(signIn(email, password))
                .then(() => {
                  // console.log('signIn success');
                  if (this.props.token) {
                    // this.setState({openAlert:true});
                    this.props.history.push("/new-dashboard");
                    // window.location.reload();
                  } else {
                    // console.log('register (223)', error);
                    let errors = this.state.errors;
                    errors["auth"] = "Erro ao tentar inicializar.";
                    this.setState({ processing: false, errors: errors });
                  }
                })
                .catch(error => {
                  // console.log('register (230)', error);
                  let errors = this.state.errors;
                  errors["auth"] = error;
                  this.setState({ processing: false, errors: errors });
                });
            })
            .catch(error => {
              // console.log('register (237)', error.toString().indexOf('9900'));
              let _error = error.toString();
              let errors = this.state.errors;
              let message_error =
                "Erro ao tentar se registar. Verifique os dados e tente novamente.";
              let isCPFDuplicated = _error.indexOf("9900") > 0 ? true : false;
              if (isCPFDuplicated) {
                message_error = "CPF já cadastrado";
              }
              errors["auth"] = message_error;
              this.setState({ processing: false, errors: errors });
            });
        })
        .catch(error => {
          console.log("register (244)", error);
          let errors = this.state.errors;
          errors["auth"] = error;
          this.setState({ processing: false, errors: errors });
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
  handleAddress=(address, neighborhood , city,state) => {
    this.setState({
      fields: {
        ...this.state.fields,
        cidade: city,
        uf: state,
        endereco:
          !address && !neighborhood ? "" : `${address} - ${neighborhood}`
      }
    });
  }

 

  render() {
    // console.log('render()', this.state.errors);
    console.log("FIELDS: ",this.state.fields)
    let button_enter;
    let buttonValueState = !this.state.processing ? "ENTRAR" : "REGISTRANDO...";
    button_enter = (
      <Button
        type="submit"
        bsSize="lg"
        className="w-100 button-register"
        onClick={this.contactSubmit}
      >
        {buttonValueState}
      </Button>
    );
    // if (this.props.online) {
    // } else {
    //     button_enter = <Button type="submit" bsSize="lg" className="w-100 button-register" disabled >SERVIÇO INDISPONÍVEL</Button>
    // }
    
    return (
      <div id="register">
        <Disclaimer
          show={this.state.openDisclaimer}
          onClose={() => this.setState({ openDisclaimer: false })}
          onAccepted={() =>
            this.setState({ openDisclaimer: false, isDisclaimerAgreed: true })
          }
        />
        <Alert
          ref={"alert"}
          show={this.state.openAlert}
          onClose={() =>
            this.setState({ openAlert: false }, () => {
              this.props.history.push("/new-dashboard");
              window.location.reload();
            })
          }
        />
        <div className="bg-register" />
        <Grid>
          <Row>
            <div id="wrapper-form">
              <Image src={iconLogin} responsive className="icon-register" />
              <h2 className="title-register">Registre-se</h2>
              <p className="text-register">
                <Link to="/login">Ou se já tem uma conta, entre por aqui.</Link>
              </p>
              <form className="form-register">
                <div className="registerForm">
                  {/* <div> */}

                  <FormGroup
                    bsSize="lg"
                    controlId="formBasicNome"
                    validationState={this.state.errors.nome ? "error" : null}
                  >
                    <FormControl
                      type="text"
                      tabIndex="1"
                      // value={this.state.fields["nome"]}
                      placeholder="Nome Completo"
                      // disabled={!this.props.online}
                      onChange={e => this.handleChange("nome", e)}
                      onFocus={() => this.handleFocus("nome")}
                      onBlur={e => {
                        this.setState({
                          fields: {
                            ...this.state.fields,
                            nome: e.target.value.trim()
                          }
                        });
                      }}
                    />
                    <FormControl.Feedback />
                    {this.state.errors["nome"] && (
                      <HelpBlock>{this.state.errors["nome"]}</HelpBlock>
                    )}
                  </FormGroup>

                  <FormGroup
                    bsSize="lg"
                    controlId="formBasicCPF"
                    validationState={this.state.errors.cpf ? "error" : null}
                  >
                    <MaskedFormControl
                      type="tel"
                      tabIndex="2"
                      name="cpf"
                      placeholder="CPF"
                      mask="111.111.111-11"
                      // disabled={!this.props.online}
                      onChange={e => this.handleChange("cpf", e)}
                      onFocus={() => this.handleFocus("cpf")}
                    />
                    {this.state.errors["cpf"] && (
                      <HelpBlock>{this.state.errors["cpf"]}</HelpBlock>
                    )}
                  </FormGroup>

                  <FormGroup
                    bsSize="lg"
                    controlId="formBasicNascimento"
                    validationState={
                      this.state.errors.nascimento ? "error" : null
                    }
                  >
                    <MaskedFormControl
                      type="tel"
                      tabIndex="3"
                      name="nascimento"
                      placeholder="Data de nascimento"
                      mask="11/11/1111"
                      // disabled={!this.props.online}
                      onChange={e => this.handleChange("nascimento", e)}
                      onFocus={() => this.handleFocus("nascimento")}
                    />
                    {this.state.errors["nascimento"] && (
                      <HelpBlock>{this.state.errors["nascimento"]}</HelpBlock>
                    )}
                  </FormGroup>

                  <FormGroup
                    bsSize="lg"
                    controlId="formBasicEmail"
                    validationState={this.state.errors.email ? "error" : null}
                  >
                    <FormControl
                      type="text"
                      tabIndex="4"
                      // value={this.state.fields["email"]}
                      placeholder="Email"
                      // disabled={!this.props.online}
                      onChange={e => this.handleChange("email", e)}
                      onFocus={() => this.handleFocus("email")}
                      onBlur={e => {
                        this.setState({
                          fields: {
                            ...this.state.fields,
                            email: e.target.value.trim()
                          }
                        });
                      }}
                    />
                    <FormControl.Feedback />
                    {this.state.errors["email"] && (
                      <HelpBlock>{this.state.errors["email"]}</HelpBlock>
                    )}
                  </FormGroup>

                  <FormGroup
                    bsSize="lg"
                    controlId="formBasicCelular"
                    validationState={this.state.errors.celular ? "error" : null}
                  >
                    <MaskedFormControl
                      type="tel"
                      tabIndex="5"
                      name="celular"
                      placeholder="Tel. Celular"
                      mask="(11) 1 1111 1111"
                      // disabled={!this.props.online}
                      onChange={e => this.handleChange("celular", e)}
                      onFocus={() => this.handleFocus("celular")}
                    />
                    <FormControl.Feedback />
                    {this.state.errors["celular"] && (
                      <HelpBlock>{this.state.errors["celular"]}</HelpBlock>
                    )}
                  </FormGroup>

                  <div className="radioDiv">
                    <FormGroup
                      bsSize="lg"
                      controlId="formBasicSexo"
                      value={this.state.fields.sexo}
                      onChange={e => this.handleChange("sexo", e)}
                    >
                      <div
                        style={{
                          position: "absolute",
                          marginLeft: 75,
                          marginTop: 12
                        }}
                      >
                        <Radio tabIndex="6" name="radioGroup" inline value="M">
                          M
                        </Radio>{" "}
                        <Radio tabIndex="7" name="radioGroup" inline value="F">
                          F
                        </Radio>
                      </div>
                      <div style={{ pointerEvents: "none", width: 175 }}>
                        <FormControl
                          type="text"
                          tabIndex="-1"
                          placeholder="Sexo"
                        />
                      </div>
                    </FormGroup>
                  </div>
                  {/* </div> */}
                  {/* <div style={{ width: 20 }} /> */}
                  {/* <div style={{ width: 270 }}> */}
                  {/* <div style={{  }}> */}

                  

                  <FormGroup
                    bsSize="lg"
                    controlId="formBasicCEP"
                    validationState={this.state.errors.cep ? "error" : null}
                  >
                    <MaskedFormControl
                      type="tel"
                      tabIndex="12"
                      name="cep"
                      placeholder="CEP"
                      mask="11111-111"
                      // disabled={!this.props.online}
                      onChange={async e => {
                        this.handleChange("cep", e);
                        try {
                           await SearchAddress(
                            e.target.value, this.handleAddress
                          );
                           
                        } catch (e) {
                          console.log("err", e);
                        }
                      }}
                      onFocus={() => this.handleFocus("cep")}
                    />
                    {this.state.errors["cep"] && (
                      <HelpBlock>{this.state.errors["cep"]}</HelpBlock>
                    )}
                  </FormGroup>

                  <FormGroup
                    bsSize="lg"
                    controlId="formBasicNumero"
                    validationState={this.state.errors.numero ? "error" : null}
                  >
                    <FormControl
                      type="number"
                      tabIndex="9"
                      // value={this.state.fields["numero"]}
                      placeholder="Numero"
                      // disabled={!this.props.online}
                      onChange={e => this.handleChange("numero", e)}
                      onFocus={() => this.handleFocus("numero")}
                    />
                    <FormControl.Feedback />
                    {this.state.errors["numero"] && (
                      <HelpBlock>{this.state.errors["numero"]}</HelpBlock>
                    )}
                  </FormGroup>
                  <FormGroup
                    bsSize="lg"
                    controlId="formBasicEndereco"
                    validationState={
                      this.state.errors.endereco ? "error" : null
                    }
                  >
                    <FormControl
                      type="text"
                      tabIndex="8"
                      // value={this.state.fields["endereco"]}
                      placeholder="Endereco"
                      // disabled={!this.props.online}
                      value ={this.state.fields.endereco}
                      onChange={e => this.handleChange("endereco", e)}
                      onFocus={() => this.handleFocus("endereco")}
                      onBlur={e => {
                        this.setState({
                          fields: {
                            ...this.state.fields,
                            endereco: e.target.value.trim()
                          }
                        });
                      }}
                    />
                    <FormControl.Feedback />
                    {this.state.errors["endereco"] && (
                      <HelpBlock>{this.state.errors["endereco"]}</HelpBlock>
                    )}
                  </FormGroup>
                  <FormGroup
                    bsSize="lg"
                    controlId="formBasicCidade"
                    validationState={this.state.errors.cidade ? "error" : null}
                  >
                    <FormControl
                      type="text"
                      tabIndex="10"
                      // value={this.state.fields["cidade"]}
                      placeholder="Cidade"
                      // disabled={!this.props.online}
                      value ={this.state.fields.cidade}
                      disabled
                      onChange={e => this.handleChange("cidade", e)}
                      onFocus={() => this.handleFocus("cidade")}
                      onBlur={e => {
                        this.setState({
                          fields: {
                            ...this.state.fields,
                            cidade: e.target.value.trim()
                          }
                        });
                      }}
                    />
                    <FormControl.Feedback />
                    {this.state.errors["cidade"] && (
                      <HelpBlock>{this.state.errors["cidade"]}</HelpBlock>
                    )}
                  </FormGroup>

                  <FormGroup
                    bsSize="lg"
                    controlId="formBasicUF"
                    validationState={this.state.errors.uf ? "error" : null}
                  >
                    <FormControl
                      type="text"
                      tabIndex="11"
                      // value={this.state.fields["uf"]}
                      placeholder="Estado"
                      // disabled={!this.props.online}
                      value ={this.state.fields.uf}
                      disabled
                      onChange={e => this.handleChange("uf", e)}
                      onFocus={() => this.handleFocus("uf")}
                      onBlur={e => {
                        this.setState({
                          fields: {
                            ...this.state.fields,
                            uf: e.target.value.trim()
                          }
                        });
                      }}
                    />
                    <FormControl.Feedback />
                    {this.state.errors["uf"] && (
                      <HelpBlock>{this.state.errors["uf"]}</HelpBlock>
                    )}
                  </FormGroup>

                  

                  <FormGroup
                    bsSize="lg"
                    controlId="formBasicPassword"
                    validationState={
                      this.state.errors.password ? "error" : null
                    }
                  >
                    <FormControl
                      type="password"
                      tabIndex="13"
                      // value={this.state.fields["password"]}
                      placeholder="Senha"
                      // disabled={!this.props.online}
                      onChange={e => this.handleChange("password", e)}
                      onFocus={() => this.handleFocus("password")}
                    />
                    <FormControl.Feedback />
                    {this.state.errors["password"] && (
                      <HelpBlock>{this.state.errors["password"]}</HelpBlock>
                    )}
                  </FormGroup>

                  {/* </div> */}
                </div>

                <div>
                  <Checkbox
                    onClick={() => {
                      this.setState({
                        // openDisclaimer:this.state.isDisclaimerAgreed?,
                        isDisclaimerAgreed: !this.state.isDisclaimerAgreed
                      });
                    }}
                    checked={this.state.isDisclaimerAgreed}
                  />
                  <div style={{ paddingLeft: 20 }}>
                    Estou de acordo com os Termos de Uso. &nbsp;
                    <a
                      style={{ cursor: "pointer" }}
                      onClick={() => this.setState({ openDisclaimer: true })}
                    >
                      (clique para visualizar)
                    </a>
                  </div>
                  {!this.state.isDisclaimerAgreed && (
                    <HelpBlock>{this.state.errors["disclaimer"]}</HelpBlock>
                  )}
                </div>

                {button_enter}

                {this.state.errors["auth"] && (
                  <HelpBlock className="help-block">
                    {this.state.errors["auth"]}
                  </HelpBlock>
                )}
              </form>
              <p className="version-text">{"version " + VERSION}</p>
            </div>
          </Row>
        </Grid>
      </div>
    );
  }
}

const mapStateToProps = state => ({
  online: state.auth.online,
  token: state.auth.token,
  isUserMadeByRegister: state.auth.isUserMadeByRegister,
  login: state.auth.login,
  senha: state.auth.senha,
  locations: state.locations,
});

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      attemptConnection,
      signIn
    },
    dispatch
  );

export default connect(mapStateToProps)(Register);
