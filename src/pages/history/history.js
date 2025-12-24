import React from "react";
import moment from "moment";

import MyModal from "./modal";
import Details from "./details";
import Cards from "./cards";

import MapRoutes from "../../components/maproutes";

import { connect } from "react-redux";
import { Tab, Tabs } from "react-bootstrap";

import { fetchSchedule, cancelSchedule } from "../../actions/a_schedule";
import { toast, ToastContainer } from "react-toastify";

class History extends React.Component {
  constructor(props, context) {
    super(props, context);

    this.handleSelect = this.handleSelect.bind(this);
    this.state = {
      key: "Consulta",
      mock: {
        bairro: "ICARAI",
        cep: "24220-121",
        cidade: "NITEROI",
        codEndereco: "1",
        codEspecialidade: "2",
        codEstabelecimento: "7884",
        codStatusAgendamento: "1",
        codStatusPagamento: "1",
        codTipoEvento: "1",
        codTipoPagamento: "",
        dataAgendada: "11/07/2018",
        dtMovimentacao: "27/06/2018 09:24:43",
        endereco: "RUA MARIZ E BARROS, 176 SL 603",
        especialidade: "Cardiologia",
        horaAgendada: "15:40",
        idAgendamento: "1952",
        idBeneficiario: "3",
        latitude: "-22.9079560",
        longitude: "-43.1063912",
        nomeBeneficiario: "LUIS INACIO CARDOSO",
        nomeEstabelecimento: "CARDIOLOGIA MARIZ E BARROS SC",
        statusAgendamento: "Agendado (Aguardando Pagamento)",
        statusPagamento: "Aguardando A Escolha Do Tipo De Pagamento",
        tipoDia: "quarta-feira",
        tipoEvento: "Consulta",
        tipoPagamento: "",
        uf: "RJ",
        valorEvento: "70.00"
      },
      showModal: false,
      openDisclaimer: false,
      openApolice: false,
      openMapRoutes: false,
      showModalRemarcar: false,
      openSubscription: false,
      openPayment: false,
      paymentOptions: {},
      propsModal: {}
    };

    this.formdata = {
      // Sempre verdadeiro no agendamento
      operation: 1,
      event: 1,
      specialty: "",
      establishmentId: 1,
      addressId: 1,
      reservationDate: 1,
      reservationTime: 1,
      patientId: 1,
      // Valores default
      period: 0,
      days: [1, 2, 3, 4, 5, 6, 7],
      city: "Rio de Janeiro",
      state: "RJ",
      latitude: -23.009274,
      longitude: -43.295355,
      sideMenu: false
    };
  }

  componentDidMount() {
    // check subscription status
    this.props.dispatch(fetchSchedule());
  }

  changePropsModal = props => {
    this.setState({ propsModal: props });
  };

  handleSelect = key => {
    this.setState({ key });
  };

  handleModal = item => {
    this.setState({ showModal: true, mock: item });
  };

  closeModal = () => {
    this.setState({ showModal: false });
    this.closeModalRemarcar();
  };

  handleModalRemarcar = item => {
    this.setState({ showModalRemarcar: true, mock: item });
  };

  closeModalRemarcar = () => {
    this.setState({ showModalRemarcar: false });
  };

  _cancelSchedule = id => {
    this.props.dispatch(cancelSchedule(id)).then(
      () => {
        this.props.history.push(`/new-dashboard`);
        toast.success("Cancelado com sucesso!");
      },
      () => {
        toast.error("Não foi possível cancelar :(");
      }
    );

    this.props.dispatch({ type: "schedule/CANCEL_SCHEDULE" });
    //this.setState({disabledButtonCancel: false})
  };

  isValidForm = () => {
    const requiredParams = {
      tipoOperacao: this.formdata.operation,
      tipoEvento: this.formdata.event,
      codEspecialidade: this.formdata.specialty,
      codEstabelecimento: this.formdata.establishmentId,
      // 'codProfissional': this.formdata.professionalId,
      codEndereco: this.formdata.addressId,
      dataAgendamento: this.formdata.reservationDate,
      horaAgendamento: this.formdata.reservationTime,
      idBeneficiario: this.formdata.patient ? this.formdata.patient.id : null
    };

    let valid = true;
    Object.keys(requiredParams).map(key => {
      if (requiredParams[key] === undefined || requiredParams[key] === null) {
        valid = false;
      }
    });

    return valid;
  };

  render() {
    let today = moment(new Date(), "DD/MM/Y")
      .format("D [de] MMMM [de] YYYY")
      .toUpperCase();
    let totalConsultas = 0;
    let totalExames = 0;
    if (this.props.schedule !== null) {
      this.props.schedule.forEach(element => {
        if (element.codTipoEvento === "1") {
          totalConsultas++;
        } else if (element.codTipoEvento === "2") {
          totalExames++;
        }
      });
    }

    return (
      <React.Fragment>
        <main className="app-main moveAppMain">
          <MapRoutes
            ref={"maps"}
            show={this.state.openMapRoutes}
            path={this.state.path}
            onClose={() => this.setState({ openMapRoutes: false })}
          />

          {/* <div id='dashboard'>
                        
                        <div className='headerAgendamento'>
                            <h3 className={this.state.showModal ? 'hide' : 'show'}>
                            AGENDAMENTOS</h3>
                            <button onClick={() => this.props.history.push('/new-dashboard')}>CANCELAR</button>
                            <h3 className={this.state.showModal ? 'show' : 'hide'}
                            onClick={this.closeModal} style={{cursor:'pointer'}} ><i className="fas fa-chevron-left"></i> VOLTAR</h3>
                        </div> */}

          <div id="create-schedule">
            <div className="consult-form-header">
              <h1>AGENDAMENTOS</h1>
              <button onClick={() => this.props.history.push("/new-dashboard")}>
                VOLTAR
              </button>
            </div>

            <MyModal showModal={this.state.showModal} item={this.state.mock}>
              <Details
                handleModalRemarcar={this.handleModalRemarcar}
                cancel={this._cancelSchedule}
                detail={this.state.mock}
                closeModal={this.closeModal}
                seeRoute={path_in =>
                  this.setState({ path: path_in, openMapRoutes: true })
                }
              />
              <ToastContainer />
            </MyModal>

            <Tabs
              activeKey={this.state.key}
              onSelect={this.handleSelect}
              id="controlled-tab-example"
            >
              <Tab eventKey={"Consulta"} title="CONSULTAS">
                {totalConsultas > 0 && (
                  <Cards
                    data={this.props.schedule}
                    state={this.state.key}
                    handleModal={this.handleModal}
                    showModal={this.state.showModal}
                    handleModalRemarcar={this.handleModalRemarcar}
                    showModal={this.state.showModalRemarcar}
                  />
                )}
                {totalConsultas === 0 && (
                  <div style={{ marginLeft: 20, marginTop: 20 }}>
                    Você ainda não tem nenhum histórico de consulta.
                  </div>
                )}
              </Tab>

              <Tab eventKey={"Exame"} title="EXAMES">
                {totalExames > 0 && (
                  <Cards
                    data={this.props.schedule}
                    state={this.state.key}
                    handleModal={this.handleModal}
                    showModal={this.state.showModal}
                  />
                )}
                {totalExames === 0 && (
                  <div style={{ marginLeft: 20, marginTop: 20 }}>
                    Você ainda não tem nenhum histórico de exames.
                  </div>
                )}
              </Tab>
            </Tabs>
          </div>
        </main>
      </React.Fragment>
    );
  }
}

const mapStateToProps = state => ({
  schedule: state.schedule.object,
  user: state.auth.user,
  isUserMadeByRegister: state.profile,
  selectedProfessional: state.professionals.selected,
  messages: state.messages
});

export default connect(mapStateToProps)(History);
