import React from "react";
import { Grid, Modal, Row } from "react-bootstrap";
import SuccessPage, { Payment } from "../../components/forms/payment";
import TestForm from "./../../components/forms/specialty";
import MethodPayment from "./../../components/lightbox/methodPayment";
import MultiStep from "./../../lib/multistep";
import "./../../sass/create-schedule.scss";
import Aside from "./../dashboard/aside";
import Header from "./../dashboard/header";
import { cleanScheduleStore } from "../../actions/a_schedule";
import { connect } from "react-redux";

class FormSchedule extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      paymentOptions: {},
      propsModal: {}
    };
  }

  componentDidMount() {}

  handleClose = () => {
    this.setState({ show: false });
    this.state.paymentOptions.closeModal();
    // this.props.history.push(`/consult/${this.state.paymentOptions.reservationId}`)
    window.location.reload();
  };

  handleOpen = params => {
    this.setState({ show: true, paymentOptions: params });
  };

  handlePayment = () => {
    // TODO: Call 3VS payment service.
  };

  changePropsModal = props => {
    this.setState({ propsModal: props });
  };

  render() {
    const steps = [
      {
        title: "Método",
        component: (
          <MethodPayment
            nextStep={() => this._multistep.nextStep()}
            changePropsModal={this.changePropsModal}
            {...this.state.paymentOptions}
          />
        )
      },
      {
        title: "Dados",
        component: (
          <Payment
            nextStep={() => this._multistep.nextStep()}
            prevStep={() => this._multistep.prevStep()}
            onPay={this.handlePayment}
            changePropsModal={this.changePropsModal}
            {...this.state.paymentOptions}
          />
        )
      },
      {
        title: "Confirmação",
        component: (
          <SuccessPage
            nextStep={() => this._multistep.nextStep()}
            prevStep={() => this._multistep.prevStep()}
            closeModal={this.handleClose}
            {...this.state.propsModal}
          />
        )
      }
    ];

    return (
      <React.Fragment>
        {/* <Header /> */}
        {/* <Aside history={this.props.history}/> */}

        <main className="app-main" style={{ marginLeft: 0 }}>
          <Modal
            className="lightbox"
            show={this.state.show}
            onHide={this.handleClose}
          >
            <Modal.Header closeButton />
            <MultiStep
              ref={multistep => (this._multistep = multistep)}
              steps={steps}
              titleHeader="TERCEIRA VIA EM SAÚDE"
            />
          </Modal>

          <div id="create-schedule">
            <div className="consult-form-header">
              <h1>NOVA CONSULTA</h1>
              <button
                onClick={() => {
                  this.props.cleanScheduleStore();
                  this.props.history.push("/new-dashboard");
                }}
              >
                CANCELAR
              </button>
            </div>
            <Grid fluid>
              <Row>
                <TestForm openModal={this.handleOpen} />
              </Row>
            </Grid>
          </div>
        </main>
      </React.Fragment>
    );
  }
}

const mapDispatchToProps = {
  cleanScheduleStore
};

export default connect(
  null,
  mapDispatchToProps
)(FormSchedule);
