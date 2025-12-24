import moment from "moment";
import React from "react";
import pickBy from "lodash/pickBy";
import {
  Button,
  Glyphicon,
  Panel,
  PanelGroup,
  Row,
  Col,
  Grid
} from "react-bootstrap";
import { connect } from "react-redux";
import { withRouter } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { bindActionCreators } from "redux";
import { OverlayView, Marker } from "react-google-maps";
import { SelectProfessional } from "./select-professional";

// Ações e Funções
import { geocodeAddress, geocodeCoordinate } from "../../actions/a_map";
import {
  searchExams,
  getLaboratories,
  getProfessional,
  getProfessionals,
  getInstitutes,
  getSolicitante,
  postReservation,
  confirmExam,
  cancelReservation
} from "../../actions/a_schedule";
import { loadObjectFromSession, saveObjectToSession } from "../../lib/storage";
import EventManager from "../../lib/eventmanager";

// Componentes
import { ProppedMap } from "../map";
import { Patient } from "./patient";
import { Specialty } from "./specialty";
import ExamList from "./exam-list";
import { Professional } from "./professional";

// Imagens
import bigMarker from "./../../resources/marker-big-label.png";
import smallMarker from "./../../resources/marker-new-label-close.png";
import flatMarker from "./../../resources/marker-flat-label.png";
import exameDefault from "./../../resources/exam-default.png";
import newMarker from "./../../resources/marker-new-label-mini.png";
import Location from "./location";
import AsyncAutoComplete from "../AsyncAutoComplete";
import SearchExams from "./search-exams";
import { DateTime } from "./datetime";
import { CardsWithoutClinicalBody } from "../professional/cards-without-clinical-body";
import { SelectInstitute } from "./select-institute";

// import smallMarker from './../../resources/marker-small-label.png';

export class ExamForm extends React.Component {
  // Necessário configurar âncora (ponto de origem no mapa), pois a imagem não é simétrica.
  // O ponto (128, 169) é onde a parte roxa aponta.
  bigMarkerIcon = {
    url: newMarker,
    anchor: { x: 24, y: 80 }
  };

  smallMarkerIcon = {
    url: smallMarker,
    anchor: { x: 24, y: 80 }
    // anchor: { x: 24, y: 120 },
  };

  flatMarkerIcon = {
    url: flatMarker,
    anchor: { x: 42, y: 120 }
  };

  afterMarkerIcon = {
    url: bigMarker,
    anchor: { x: 128, y: 169 }
  };
  initialState = {
    activeKey: "1",
    disable: true,
    manager: new EventManager(true),
    providers: [],
    examProvider: { exam: null },
    providerConfirmed: false,
    patient: null,
    procedimento: [],
    tipoEvento: 2,
    idAgendamento: 1,
    scheduleDisabled: false,
    locationSummary: null
  };
  initialForm = {
    // Sempre verdadeiro no agendamento
    operation: 1,
    event: 1,

    // Valores default
    period: 0,
    days: [1, 2, 3, 4, 5, 6, 7],
    city: "Rio de Janeiro",
    state: "RJ",
    latitude: -23.009274,
    longitude: -43.295355,

    // // Vem do Agendamento
    startDate: moment().format("DD/MM/Y"),
    endDate: moment()
      .add(30, "days")
      .format("DD/MM/Y")
  };

  constructor(props) {
    super(props);
    this.state = this.initialState;

    // TODO: 3VS - nome dos parâmetros deveria ser consistente.
    this.formdata = { ...this.initialForm };

    this.valid = {
      exam: false,
      professional: false,
      patient: false
    };

    this.subscriptions = {};

    // Subscrição a eventos importantes.

    this.state.manager.subscribe("onLoadSolicitante", professional => {
      this.setState({ nome: professional });
      const params = {
        nomeSolicitante: this.state.nome
      };
      this.props.getSolicitante(params).then(solicitantes => {
        this.state.manager.publish(
          "onDoneSolicitante",
          (this.state.professionals = solicitantes)
        );
      });
    });
    this.state.manager.subscribe("onSelectProfessional", professional => {
      this.valid.professional = true;
      this.setState({ professional });
    });

    this.state.manager.subscribe("onCloseProfessional", () => {
      this.valid.professional = false;
      this.setState({ professional: null });
    });

    this.state.manager.subscribe("onSelectPatient", patient => {
      this.valid.patient = true;
      this.state.patient = patient;
    });

    this.state.manager.subscribe("onSelectExam", exam => {
      this.valid.exam = true;
      this.valid.establishmentId = false;
      this.valid.patient = false;
      this.setState(
        {
          providerConfirmed: false,
          examProvider: { exam: exam.descricao },
          procedimento: exam,
          disable: false
        },
        () => {
          this.subscriptions[
            "onSelectExamProvider"
          ] = this.state.manager.subscribe(
            "onSelectExamProvider",
            examProvider => {
              examProvider.exame = exam.descricao;
              this.setState({ examProvider });
            }
          );

          this.subscriptions[
            "onCloseExamProvider"
          ] = this.state.manager.subscribe("onCloseExamProvider", () => {
            this.setState({ examProvider: { exam: null } });
          });
        }
      );
    });

    this.state.manager.subscribe("onLoadLaboratories", data => {
      const params = {
        uf: this.formdata.state,
        cidade: this.formdata.city,
        dataInicial: this.formdata.startDate,
        codProcedimento: data.codProcedimento
      };
      this.props.getLaboratories(params).then(() => {
        this.state.manager.publish(
          "onDoneLaboratories",
          this.props.laboratories
        );
      });
    });

    this.state.manager.subscribe("onConfirmExamProvider", examProvider => {
      let providers = this.state.providers;
      providers.push(examProvider);
      this.valid.exam = true;

      // Ao confirmar provider, não permita selecionar provider novo.
      this.setState({ providers, providerConfirmed: true }, () => {
        this.state.manager.unsubscribe(
          this.subscriptions["onSelectExamProvider"]
        );
        this.state.manager.unsubscribe(
          this.subscriptions["onCloseExamProvider"]
        );
      });
    });

    this.state.manager.subscribe("onRemoveExamProvider", examProvider => {
      let providers = this.state.providers;
      let delIndex = providers
        .map(provider => provider.id)
        .indexOf(examProvider.id);
      providers.splice(delIndex, 1);

      if (providers.length == 0) this.valid.exam = false;
      this.setState({ providers });
    });

    this.state.manager.subscribe("onSearch", () => {
      this.setState({
        examProvider: { exam: null },
        providerConfirmed: false,
        disable: true
      });
    });
  }

  componentDidMount() {
    // window.addEventListener("beforeunload", this.onUnload)
    // const formdata = loadObjectFromSession("examData")
    // if (formdata) {
    //     this.formdata = formdata
    //     this.setState({ disable: !("specialty" in this.formdata) })
    // }

    this.setVerticalBorder();
  }

  // componentWillUnmount() {
  //     window.removeEventListener("beforeunload", this.onUnload)
  // }

  // onUnload = () => {
  //     saveObjectToSession(this.formdata, "examData")
  // }

  getLatLng = address => {
    this.setState({ loading: { ...this.state.loading, location: true } });
    this.props.geocodeAddress(address).then(() => {
      this.props.mapLocation.address_components.map(component => {
        if (component.types.indexOf("administrative_area_level_2") > -1)
          this.formdata.city = component.short_name;
        else if (component.types.indexOf("administrative_area_level_1") > -1)
          this.formdata.state = component.short_name;
      });

      this.formdata.latitude = this.props.center.lat;
      this.formdata.longitude = this.props.center.lng;
      setTimeout(() => {
        this.setState({ loading: { ...this.state.loading, location: false } });
      }, 1000);
    });

    this.getInstitutes();
  };

  getLocation = (latitude, longitude) => {
    this.setState({ loading: { ...this.state.loading, location: true } });
    this.props.geocodeCoordinate(latitude, longitude).then(location => {
      location.address_components.map(component => {
        if (component.types.indexOf("administrative_area_level_2") > -1)
          this.formdata.city = component.short_name;
        else if (component.types.indexOf("administrative_area_level_1") > -1)
          this.formdata.state = component.short_name;
      });

      this.formdata.latitude = location.geometry.location.lat;
      this.formdata.longitude = location.geometry.location.lng;
      setTimeout(() => {
        this.setState({ loading: { ...this.state.loading, location: false } });
      }, 1000);
    });

    this.getInstitutes();
  };

  onNext = index => {
    let activeKey = `${parseInt(index) + 1}`;

    let disable = this.state.disable;
    if (index == "1") disable = false;

    this.setState({ activeKey, disable });
  };

  handleSelect = activeKey => {
    this.setState({
      activeKey: this.state.disable ? "1" : activeKey
    });
  };

  setFieldNoFetch = (index, value) => {
    this.formdata[index] = value;
    this.forceUpdate();
  };

  setField = (index, value) => {
    this.formdata[index] = value;
    if (index === "exam") {
      this.formdata = { ...this.initialForm };
      this.formdata[index] = value;
      this.getInstitutes();
      this.setState(
        {
          ...this.initialState
        },
        () => {
          if (value.necessitaAgendamento === "N") {
            this.setState({
              scheduleDisabled: true
            });
          }
        }
      );
    }

    clearInterval(this.timer);
    this.timer = setTimeout(() => {}, 100);
  };

  getInstitutes = () => {
    const { neighborhood, city, state, exam } = this.formdata;
    const data = pickBy({
      tipoEvento: 2,
      codEspecialidade: exam.codEspecialidade,
      codProcedimento: exam.codProcedimento,
      codTabelaProc: exam.codTabelaProc,
      uf: state,
      cidade: city,
      bairro: neighborhood
    });

    this.props.getInstitutes(data);
  };

  getProfessionals = institute => {
    // Vamos buscar profissionais, cada vez que mudamos os campos importantes.
    const params = {
      codEstabelecimento: institute.codEstabelecimento,
      codEndereco: institute.codEndereco,
      tipoEvento: 2,
      tipoExame: this.formdata.exam.tipoExame,
      codEspecialidade: this.formdata.exam.codEspecialidade,
      dataInicial: this.formdata.startDate,
      dataFinal: this.formdata.endDate
    };

    let info = toast.info("Buscando...", {
      autoClose: false
    });

    this.props.getProfessionals(params).then(professionals => {
      toast.dismiss(info);
      if (professionals.length == 0) toast.error("Nada encontrado :(");
      else if (professionals) toast.success("Atualizado!");
    });
  };

  onSubmit = () => {
    const params = {
      ...this.state,
      codEstabelecimento: this.formdata.establishmentId,
      codEndereco: this.formdata.addressId,
      procedimento: this.formdata.exam
    };
    this.props.confirmExam(params).then(data => {
      this.setState({
        valorCobrado: data.vlrPedido,
        idAgendamento: data.idPedido
      });
      this.state.manager.publish("onConfirmExam", data);

      if (this.formdata.exam.necessitaAgendamento === "S") {
        const postReservationParams = {
          tipoOperacao: this.formdata.operation,
          tipoEvento: 2,
          tipoExame: this.formdata.exam.tipoExame,
          idPedido: data.idPedido,
          codEspecialidade: this.formdata.exam.codEspecialidade,
          codEstabelecimento: this.formdata.selectedEstablishmentId,
          codProfissional: this.formdata.professionalId,
          codEndereco: this.formdata.selectedAddressId,
          dataAgendamento: this.formdata.reservationDate,
          horaAgendamento: this.formdata.reservationTime.replace(":", ""),
          idBeneficiario: this.formdata.patient
            ? this.formdata.patient.id
            : null,
          nomeProfissional: this.formdata.searchName,
          crm: this.formdata.crm
        };

        this.props
          .postReservation(postReservationParams, this.formdata.exclude)
          .then(({ reservationId, scheduleValue }) => {
            if (reservationId) {
              this.props.openModal({
                reservationId,
                scheduleValue,
                idBeneficiario: this.formdata.patient
                  ? this.formdata.patient.id
                  : null,
                closeModal: () => this.props.cancelReservation(reservationId)
              });
              // sessionStorage.removeItem('scheduleData')
              // sessionStorage.removeItem('state')
              this.setState({ isOpen: false });
            } else {
              console.log("Erro ao obter Reservation Id");
              this.setState({ buttonScheduleValue: "ERRO, TENTE NOVAMENTE" });
            }
          })
          .catch(error => {
            console.log("error reservation", error);
            this.setState({ buttonScheduleValue: "ERRO, TENTE NOVAMENTE" });
          });
      }
    });

    this.state.manager.subscribe("onConfirmExam", data => {
      this.props.openModal({
        reservationId: data ? data.idPedido : this.state.idAgendamento,
        idBeneficiario: this.state.patient ? this.state.patient.id : null,
        scheduleValue: data ? data.vlrPedido : this.state.valorCobrado,
        closeModal: async () =>
          await this.props.cancelReservation(data.idPedido)
      });
    });
  };

  renderArrowIcon = activeKey => (
    <Glyphicon
      glyph={
        this.state.activeKey == activeKey ? "chevron-left" : "chevron-down"
      }
      className="arrows"
    />
  );

  renderErrorIcon = labelError => {
    if (typeof this.props.reservationError === "object") {
      if (
        labelError in this.props.reservationError &&
        this.props.reservationError[labelError]
      )
        return (
          <Glyphicon
            glyph="exclamation-sign"
            style={{ marginRight: 32, color: "red" }}
          />
        );
    } else {
      console.warn(
        "Valor inesperado de reservation Error",
        this.props.reservationError
      );
      console.warn(
        "Esperado um objeto, mas foi recebido ",
        typeof this.props.reservationErrpr
      );
    }
  };

  renderCheckedIcon = keyName => {
    if (!Array.isArray(keyName))
      return console.warn("Desculpe, só atendo a matriz!");

    let valid = true;
    return keyName.map((name, index) => {
      if (!(name in this.valid && this.valid[name])) {
        valid = false;
      }

      if (valid && keyName.length == index + 1) {
        return (
          <React.Fragment key={keyName}>
            <div className="border-rounded" />
            <Glyphicon
              key={index}
              glyph="ok"
              style={{
                borderRadius: 50,
                top: 20,
                left: 25,
                backgroundColor: "#307f02",
                zIndex: 1,
                width: 45,
                height: 45,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            />
          </React.Fragment>
        );
      }
    });
  };

  scrollTo = (element, to, duration) => {
    let start = element.scrollTop,
      change = to - start,
      currentTime = 0,
      increment = 20;

    const easeInOutQuad = (t, b, c, d) => {
        t /= d / 2;
        if (t < 1) return (c / 2) * t * t + b;
        t--;
        return (-c / 2) * (t * (t - 2) - 1) + b;
      },
      animateScroll = () => {
        currentTime += increment;
        let val = easeInOutQuad(currentTime, start, change, duration);

        element.scrollTop = parseInt(val);
        if (currentTime < duration) {
          requestAnimationFrame(animateScroll);
        } else {
          element.scrollTop = to;
        }
      };
    animateScroll();
  };

  scrollToTop = panelCollapse => {
    let panelGroup = document.getElementById("agendamento-accordion"),
      to = document.getElementById(panelCollapse).getBoundingClientRect().top;

    setTimeout(() => {
      this.scrollTo(panelGroup, to, 1250);
      // panelGroup.scrollTop = 0
      // panelGroup.scrollTop = document.getElementById(panelCollapse).getBoundingClientRect().top
    }, 400);
  };

  preLoading = () => {
    // props.resetCurrentDay()

    return (
      <div
        style={{
          position: "absolute",
          right: 40,
          left: 420,
          top: 40,
          bottom: 34,
          backgroundColor: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <button
          onClick={() => this.toggleOpen(this.state.openKey)}
          type="button"
          className="close"
          style={{ position: "absolute", top: 30, right: 30 }}
        >
          <span aria-hidden="true">×</span>
          <span className="sr-only">Close</span>
        </button>
        <div className="loader" style={{ width: 60, height: 60 }} />
      </div>
    );
  };

  isValidForm = () => {
    if (
      ((!this.state.scheduleDisabled && this.formdata.professionalName) ||
        this.state.scheduleDisabled) &&
      this.state.patient
    )
      return true;

    return false;
  };

  setVerticalBorder = () => {
    Array.from(document.getElementsByClassName("panel-heading"), element =>
      element.insertAdjacentHTML(
        "afterbegin",
        '<div class="vertical-border"></div>'
      )
    );
    Array.from(document.getElementsByClassName("panel-body"), element =>
      element.insertAdjacentHTML(
        "afterbegin",
        '<div class="vertical-border"></div>'
      )
    );
  };

  /*
            Funcoes SelectProfessional
        */

  toggleOpen = (key, data) => {
    if (this.setFieldNoFetch && data) {
      this.setFieldNoFetch("establishmentId", data.codEstabelecimento);
      this.setFieldNoFetch("addressId", data.codEndereco);
      if (this.formdata.exam.necessitaAgendamento === "S") {
        this.setState({ isOpen: true }, () => this.getProfessionals(data));
      } else {
        this.setState({
          locationSummary: data.nomeEstabelecimento
        });
        this.valid.establishmentId = true;
        this.onNext(2);
      }
    }
  };

  getProfessional = () => {
    const params = {
      tipoEvento: this.formdata.event,
      especialidade: this.formdata.specialty,
      diaSemana: this.formdata.days,
      dataInicial: this.formdata.startDate,
      dataFinal: this.formdata.endDate,
      periodoDia: this.formdata.period,
      idEstabelecimento: this.formdata.establishmentId,
      codEndereco: this.formdata.addressId
    };

    this.props.getProfessional(params);
  };
  renderModalProfessionals = () => {
    if (this.props.professionals.length === 0) return null;
    return (
      <div className="modal-professionals">
        <button
          onClick={() => {
            this.props.cleanProfessionals();
            this.toggleOpen(this.state.openKey);
          }}
          type="button"
          className="close"
        >
          <span aria-hidden="true">×</span>
          <span className="sr-only">Close</span>
        </button>

        <Grid fluid style={{ marginTop: 50 }}>
          {this.props.professionals.map(p => (
            <CardsWithoutClinicalBody
              setField={this.setFieldNoFetch}
              selectedProfessional={p}
              next={i => {
                this.valid.establishmentId = true;
                this.onNext(i);
              }}
              closeModalProfessional={this.closeModalProfessional}
              data={this.formdata}
            />
          ))}
        </Grid>
      </div>
    );
  };

  openModalProfessional = () => {
    this.setState({ isOpen: true });
  };
  closeModalProfessional = () => {
    this.setState({ isOpen: false });
  };
  setFieldNoFetch = (index, value) => {
    this.formdata[index] = value;
    this.forceUpdate();
  };

  /*
        Renderizadores de Mapa
    */
  renderMarkerLabel = loc => {
    const data = this.formdata;
    if (data.reservationTime && data.reservationDate) {
      if (
        data.selectedEstablishmentId == loc.idEstabelecimento &&
        data.selectedAddressId == loc.codEndereco
      ) {
        let datestr = moment(data.reservationDate, "DD/MM/Y").format(
          "DD MMM Y"
        );
        return (
          <div className="big-marker-label">
            <p className="big-marker-title">
              <span>{`${data.reservationTime}h`}</span> {datestr.toUpperCase()}
            </p>
            <p className="big-marker-description">
              {loc.endereco.toLowerCase()}
            </p>
          </div>
        );
      } else {
        return (
          <div className="small-marker-label">
            <p>
              <span>{loc.qtdTotalVagas}</span>
            </p>
          </div>
        );
      }
    }

    return (
      <div className="big-marker-label">
        {/* <p className="big-marker-title">
                    <span>{loc.qtdTotalVagas}</span> VAGAS DISPONÍVEIS
                </p>
                <p className="big-marker-description">
                    {loc.endereco.toLowerCase()}
                </p> */}
      </div>
    );
  };

  getMarkerIcon = loc => {
    const data = this.formdata;
    if (data.reservationTime) {
      if (
        data.selectedEstablishmentId == loc.idEstabelecimento &&
        data.selectedAddressId == loc.codEndereco
      ) {
        return this.afterMarkerIcon;
      } else {
        return this.smallMarkerIcon;
      }
    }

    return this.bigMarkerIcon;
  };

  renderMapLocations = (loc, key) => (
    <React.Fragment>
      <OverlayView
        position={{ lat: Number(loc.latitude), lng: Number(loc.longitude) }}
        mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
      >
        {this.renderMarkerLabel(loc)}
      </OverlayView>
      <Marker
        icon={this.getMarkerIcon(loc)}
        position={{ lat: Number(loc.latitude), lng: Number(loc.longitude) }}
        title={loc.nomeProfissional}
        onClick={this.toggleOpen.bind(this, key, loc, this.formdata)}
      />
    </React.Fragment>
  );
  // Fim dos renderizadores de mapa.

  render() {
    const canDisable = this.state.disable ? "disabled" : "";

    return (
      <React.Fragment>
        <div style={{ pointerEvents: this.state.disable ? "none" : "inherit" }}>
          <ProppedMap
            center={this.props.center}
            locations={this.props.institutes}
            selected={this.formdata.selectedEstablishmentId} // Usado apenar forçar o render.
            disabled={this.state.disable}
            disabledMessage="Selecione um exame ao lado para começar"
          >
            {this.renderMapLocations}
          </ProppedMap>
        </div>
        {this.state.isOpen && this.renderModalProfessionals()}
        <div>
          <PanelGroup
            accordion
            id="agendamento-accordion"
            activeKey={this.state.activeKey}
            onSelect={this.handleSelect}
            style={{ minHeight: "500px" }}
          >
            <Panel eventKey="1">
              <SearchExams
                index="1"
                next={this.onNext}
                defaultArea={this.formdata.specialty}
                setField={this.setField}
                scrollToTop={this.scrollToTop}
                manager={this.state.manager}
                providers={this.props.laboratories}
                loadOptions={this.props.searchExams}
              />
              {this.renderCheckedIcon(["exam"])}
            </Panel>
            <Panel eventKey="2" className={canDisable}>
              <Location
                index="2"
                summary={this.state.locationSummary}
                next={this.onNext}
                getLatLng={this.getLatLng}
                address={this.props.address}
                getLocation={this.getLocation}
                scrollToTop={this.scrollToTop}
                selected={this.formdata.professionalName}
                date={this.formdata.reservationDate}
                time={this.formdata.reservationTime}
              />

              <SelectInstitute
                institutes={this.props.institutes}
                toggleOpen={this.toggleOpen}
                formdata={this.formdata}
                openModalProfessional={this.openModalProfessional}
                closeModalProfessional={this.closeModalProfessional}
                setField={this.setField}
              />

              {this.formdata.exam &&
                this.formdata.exam.necessitaAgendamento === "S" && (
                  <DateTime
                    // index="3"
                    next={this.onNext}
                    setField={this.setField}
                    defaultStart={this.formdata.startDate}
                    defaultEnd={this.formdata.endDate}
                    // scrollToTop={this.scrollToTop}
                  />
                )}

              {this.renderCheckedIcon(["establishmentId"])}
              {this.renderErrorIcon("establishmentId")}
              {this.renderArrowIcon(2)}
            </Panel>
            <Panel eventKey="3" className={canDisable}>
              <Patient
                index="3"
                next={this.onNext}
                patients={this.props.patients}
                defaultPatient={this.formdata.patient}
                setField={this.setFieldNoFetch}
                scrollToTop={this.scrollToTop}
                manager={this.state.manager}
              />
              {this.renderCheckedIcon(["patient"])}
              {this.renderArrowIcon(3)}
            </Panel>
          </PanelGroup>
          <div className="group-button-checkin">
            <Button
              className="btn btn-primary-light"
              type="submit"
              onClick={this.onSubmit}
              disabled={!this.isValidForm()}
            >
              AGENDAR
            </Button>
            <p>
              Preencha todos os
              <br />
              campos para Avançar
            </p>
          </div>
        </div>
        <ToastContainer autoClose={1200} className="notification" />
      </React.Fragment>
    );
  }
}

const mapStateToProps = state => {
  let address;
  let center = undefined;
  let location = {};
  if ("address" in state.map && state.map.address) {
    address = state.map.address.formatted_address.split(",")[0];
    center = state.map.address.geometry.location;
    location = state.map.address;
  }

  return {
    patients: state.auth.user,
    professionals: state.professionals.professionals,
    specialties: state.specialties,
    laboratories: state.laboratories,
    institutes: state.institutes,
    address: address,
    center: center,
    mapLocation: location
  };
};

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      geocodeAddress,
      searchExams,
      getLaboratories,
      geocodeCoordinate,
      getProfessional,
      getProfessionals,
      getInstitutes,
      getSolicitante,
      cancelReservation,
      confirmExam,
      postReservation
    },
    dispatch
  );

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(withRouter(ExamForm));
