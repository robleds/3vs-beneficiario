import React from "react";
import { Grid, Modal, Row } from "react-bootstrap";
import SuccessPage, { Payment } from "../../components/forms/payment";
import TestForm from "../../components/forms/specialty";
import MethodPayment from "../../components/lightbox/methodPayment";
import MultiStep from "../../lib/multistep";
import "./../../sass/create-schedule-exam.scss";
import ExamForm from "../../components/forms/examform";
import { toCurrency } from "../../lib/currency";

class FormScheduleExam extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      paymentOptions: {},
      propsModal: {}
    };
  }

  handleClose = async () => {
    this.setState({ show: false });
    await this.state.paymentOptions.closeModal();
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
    const { scheduleValue } = this.state.paymentOptions;
    const paymentTitle =
      "PAGAMENTO" + (scheduleValue ? ` - ${toCurrency(scheduleValue)}` : "");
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
        title: "Instruções",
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
        {/* <Header />
                <Aside history={this.props.history}/> */}

        <main
          id="create-schedule-exam"
          className="app-main"
          style={{ marginLeft: 0 }}
        >
          <div className="exam-form-header">
            <h1>NOVO EXAME</h1>
            <button onClick={() => this.props.history.push("/new-dashboard")}>
              CANCELAR
            </button>
          </div>
          <Modal
            className="lightbox"
            show={this.state.show}
            onHide={this.handleClose}
          >
            <Modal.Header closeButton />
            <MultiStep
              ref={multistep => (this._multistep = multistep)}
              steps={steps}
              titleHeader={paymentTitle}
            />
          </Modal>

          <div id="create-schedule">
            <Grid fluid>
              <Row>
                <ExamForm openModal={this.handleOpen} />
              </Row>
            </Grid>
          </div>
        </main>
      </React.Fragment>
    );
  }
}

export default FormScheduleExam;
