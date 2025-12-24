import { withRouter } from "react-router-dom";
import React from "react";
import {
  Grid,
  Col,
  Checkbox,
  Row,
  Button,
  FormGroup,
  FormControl,
  ControlLabel,
  HelpBlock
} from "react-bootstrap";
import { connect } from "react-redux";
import { confirmPaymentSchedule } from "./../../actions/a_schedule";
import { membershipPayment } from "../../actions/a_auth";

const CreditCardForm = props => (
  <div>
    <Row className="form-group">
      <Col sm={12}>
        <label htmlFor="input-agendamento-cc-name">Nome no cartão</label>
        <input
          id="input-agendamento-cc-name"
          type="text"
          className="form-control"
          onChange={props.onChange}
          value={props.cc_name}
        />
      </Col>
    </Row>
    <Row className="form-group">
      <Col sm={12}>
        <label htmlFor="input-agendamento-cc-number">Cartão de crédito</label>
        <input
          id="input-agendamento-cc-number"
          type="number"
          className="form-control"
          onChange={props.onChange}
          value={props.cc_number}
          placeholder={`Número do seu cartão ${props.cc_label}`}
        />
      </Col>
    </Row>
    <Row className="form-group">
      <Col sm={4}>
        <label htmlFor="input-agendamento-cc-month">Mês</label>
        <input
          id="input-agendamento-cc-month"
          type="number"
          className="form-control"
          onChange={props.onChange}
          value={props.cc_month}
          placeholder="MM"
        />
      </Col>
      <Col sm={4}>
        <label htmlFor="input-agendamento-cc-year">Ano</label>
        <input
          id="input-agendamento-cc-year"
          className="form-control"
          onChange={props.onChange}
          value={props.cc_year}
          placeholder="AAAA"
        />
      </Col>
      <Col sm={4}>
        <label htmlFor="input-agendamento-cc-cv">Código</label>
        <input
          id="input-agendamento-cc-cv"
          className="form-control"
          onChange={props.onChange}
          value={props.cc_cvc}
          placeholder="CVC"
        />
      </Col>
    </Row>
  </div>
);

const BoletoForm = props => (
  <div>
    <Row>
      <Col sm={12}>
        <label htmlFor="input-agendamento-cc-cv">Código</label>
        <input
          id="input-agendamento-cc-cv"
          className="form-control"
          onChange={props.onChange}
          value={props.cc_cvc}
          placeholder="CVC"
        />
      </Col>
    </Row>
  </div>
);

class SuccessPage extends React.Component {
  state = {
    paymentValid: false,
    hasError: false
  };

  componentDidMount() {
    if ("payment" in this.props && this.props.payment.idAgendamento) {
      let params = this.props.payment;

      console.log(JSON.stringify(params));

      this.props
        .dispatch(confirmPaymentSchedule(params))
        .then(response => {
          console.log("confirmPaymentSchedule success", response);

          if ("codErro" in response && response.codErro == 0) {
            this.setState({ paymentValid: true });
            this.props.history.push('/new-dashboard')
          } else {
            console.log("Erro no pagamento do agendamento!");
            this.setState({ hasError: true });
          }
        })
        .catch(error => {
          console.log("catch error!!!", error);
        });
    } else if ("payment" in this.props && this.props.type === "membership") {
      this.props
        .dispatch(membershipPayment(this.props.payment.cartao))
        .then(response => {
          console.log("thenResp: ", response);
          if ("codErro" in response && response.codErro == 0) {
            this.setState({ paymentValid: true });
          } else {
            console.log("Erro no pagamento de adesão!");
            this.setState({ hasError: true });
          }
        })
        .catch(e => this.setState({ hasError: true }));
    }
  }

  renderSuccess = () => {
    return (
      <React.Fragment>
        <p style={{ fontSize: 35, marginBottom: 0, color: "#5A6673" }}>
          SUCESSO
        </p>
        {this.props.type === "membership" && (
          <p
            style={{
              fontSize: 20,
              margin: "20px 0",
              color: "#5A6673"
            }}
          >
            Bem-vindo a 3VS Vida Conectada!
          </p>
        )}
        <Button
          bsStyle="primary"
          className="btn-primary-light"
          style={{ padding: "10px 40px", margin: "20px 0", fontSize: 17 }}
          onClick={this.props.closeModal}
        >
          FECHAR
        </Button>
        <p style={{ color: "#5A6673", fontSize: 16 }}>
          Compartilhe com a família e com os amigos
        </p>
      </React.Fragment>
    );
  };

  renderError = () => {
    return (
      <React.Fragment>
        <p style={{ fontSize: 35, marginBottom: 0, color: "#5A6673" }}>
          ALGO DEU ERRADO
        </p>
        {this.props.type !== "membership" && (
          <React.Fragment>
            <p
              style={{
                fontSize: 20,
                margin: "20px 0",
                color: "#5A6673"
              }}
            >
              TENTE MAIS TARDE!
            </p>
            <Button
              bsStyle="primary"
              className="btn-primary-light"
              style={{ padding: "10px 40px", margin: "20px 0", fontSize: 17 }}
              onClick={this.props.closeModal}
            >
              FECHAR
            </Button>
            <p style={{ color: "#5A6673", fontSize: 16 }}>
              Compartilhe com a família e com os amigos
            </p>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  renderLoader = () => {
    return (
      <React.Fragment>
        <div className="loader" style={{ width: 60, height: 60 }} />
      </React.Fragment>
    );
  };

  render() {
    console.log("render()");
    let render = this.renderLoader();

    if (this.state.paymentValid || this.props.actionBoleto) {
      render = this.renderSuccess();
    }

    if (this.state.hasError) render = this.renderError();

    return (
      <div
        style={{
          height: 300,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        {render}
      </div>
    );
  }
}

export class Payment extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      activeKey: "1",
      varCheckBox: {
        title: "Ativar renovação automática",
        validationState: null
      },
      nomeCartao: "",
      numeroCartao: "",
      mesValidade: "",
      anoValidade: "",
      codigoSeguranca: "",
      errors: false
    };
  }
  selectOption = activeKey => {
    this.setState({ activeKey });
  };

  onChangeChecked = e => {
    let varCheckBox = {
      title: "Ativar renovação automática",
      validationState: null
    };

    if (e.target.checked) {
      varCheckBox = {
        title: "Renovação automátiva ativada",
        validationState: "success"
      };

      this.setState({ varCheckBox });
      return;
    }
    this.setState({ varCheckBox });
  };

  onSubmitPayment = () => {
    // basic validation
    if (
      this.state.nomeCartao === "" ||
      this.state.numeroCartao === "" ||
      this.state.mesValidade === "" ||
      this.state.anoValidade === "" ||
      this.state.codigoSeguranca === ""
    ) {
      return this.setState({
        errors: true
      });
    }

    let params = {
      idAgendamento: this.props.reservationId,
      tipoPagamento: 1,
      idBeneficiario: this.props.idBeneficiario,
      valorCobrado: this.props.scheduleValue,
      cartao: {
        nomeCartao: this.state.nomeCartao,
        numeroCartao: this.state.numeroCartao,
        mesValidade: this.state.mesValidade,
        anoValidade: this.state.anoValidade,
        codigoSeguranca: this.state.codigoSeguranca,
        renovacaoAutomatica: 0
        // nomeCartao: 'TEMP 3VS CARDHOLDER',
        // numeroCartao: '4539 0033 7072 5497',
        // mesValidade: '12',
        // anoValidade: '2020',
        // codigoSeguranca: '123',
      },
      geraErro: 0
    };

    // this.props.dispatch(confirmPaymentSchedule(params))
    // .then(response => {
    //     let msgErro = 'O agendamento foi confirmado com sucesso!'

    //     if('codErro' in response && response.codErro == 0 && 'msgErro' in response && response.msgErro == msgErro) {
    //         alert('pagamento recebido!')
    //     }
    //     console.log('response', response)
    // });

    this.props.changePropsModal({ payment: params });
    this.props.nextStep();
  };

  handleChange = e => {
    let key = e.target.name;
    let value = e.target.value;
    this.setState({
      [key]: value,
      errors: false
    });
  };

  render() {
    // console.log('render()');
    let { varCheckBox } = this.state;

    return (
      <Grid fluid style={{ maxWidth: 350, padding: 20 }}>
        <Row>
          <Col md={12}>
            <FormGroup controlId="formBasicText">
              <ControlLabel>* Nome no Cartão</ControlLabel>
              <FormControl
                type="text"
                value={this.state.nomeCartao}
                name="nomeCartao"
                placeholder="Digite aqui"
                onChange={this.handleChange}
              />
            </FormGroup>

            <FormGroup controlId="formBasicText">
              <ControlLabel>* Números do Cartão</ControlLabel>
              <FormControl
                type="number"
                name="numeroCartao"
                value={this.state.numeroCartao}
                placeholder="Digite aqui"
                onChange={this.handleChange}
              />
            </FormGroup>

            <FormGroup controlId="formControlsSelect">
              <ControlLabel>* Data expiração</ControlLabel>
              <Row>
                <Col xs={6}>
                  <FormControl
                    onChange={this.handleChange}
                    name="mesValidade"
                    componentClass="select"
                    placeholder="select"
                  >
                    <option value="select">Mês</option>
                    <option value="01">01</option>
                    <option value="02">02</option>
                    <option value="03">03</option>
                    <option value="04">04</option>
                    <option value="05">05</option>
                    <option value="06">06</option>
                    <option value="07">07</option>
                    <option value="08">08</option>
                    <option value="09">09</option>
                    <option value="10">10</option>
                    <option value="11">11</option>
                    <option value="12">12</option>
                  </FormControl>
                </Col>
                <Col xs={6}>
                  <FormControl
                    onChange={this.handleChange}
                    name="anoValidade"
                    componentClass="select"
                    placeholder="select"
                  >
                    <option value="select">Ano</option>
                    <option value="2018">2018</option>
                    <option value="2019">2019</option>
                    <option value="2020">2020</option>
                    <option value="2021">2021</option>
                    <option value="2022">2022</option>
                    <option value="2023">2023</option>
                    <option value="2024">2024</option>
                    <option value="2025">2025</option>
                    <option value="2026">2026</option>
                    <option value="2027">2027</option>
                    <option value="2028">2028</option>
                    <option value="2029">2029</option>
                    <option value="2030">2030</option>
                  </FormControl>
                </Col>
              </Row>
            </FormGroup>

            <FormGroup controlId="formBasicText">
              <ControlLabel>*Código Segurança</ControlLabel>
              <FormControl
                type="number"
                name="codigoSeguranca"
                value={this.state.codigoSeguranca}
                placeholder="Enter text"
                onChange={this.handleChange}
              />
            </FormGroup>

            {/* <FormGroup>
                            <Checkbox onChange={this.onChangeChecked} validationState={varCheckBox.validationState}>{varCheckBox.title}</Checkbox>
                        </FormGroup> */}

            <Button
              onClick={this.props.prevStep}
              bsStyle="primary"
              style={{ marginRight: 10 }}
            >
              Anterior
            </Button>
            <Button onClick={this.onSubmitPayment} bsStyle="primary">
              Próximo
            </Button>
            {this.state.errors && (
              <HelpBlock style={{ color: "#ff0000" }}>
                {"Preencha todos os campos!"}
              </HelpBlock>
            )}
          </Col>
        </Row>
      </Grid>
    );
  }
}

const mapStateToProps = state => ({
  schedule: state.schedule.object,
  cancelled: state.schedule.cancelled
});

export default withRouter(connect(mapStateToProps)(SuccessPage));
