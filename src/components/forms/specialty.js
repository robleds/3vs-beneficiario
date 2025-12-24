import moment from "moment";
import React, { createRef } from "react";
import {
  Button,
  Glyphicon,
  Grid,
  Media,
  Panel,
  PanelGroup
} from "react-bootstrap";
import pickBy from "lodash/pickBy";
import MuiButton from "@material-ui/core/Button";
import { Marker, OverlayView } from "react-google-maps";
import { connect } from "react-redux";
import { withRouter } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { bindActionCreators } from "redux";
import { geocodeAddress, geocodeCoordinate } from "../../actions/a_map";
import {
  getProfessional,
  getProfessionals,
  getSpecialties,
  postReservation,
  getNeighborhoods,
  getInstitutes,
  cleanProfessionals,
  cancelReservation
} from "../../actions/a_schedule";
import { loadObjectFromSession, saveObjectToSession } from "../../lib/storage";
import { ProppedMap } from "../map";
import { CardsWithClinicalBody } from "./../professional/cards-with-clinical-body";
import { CardsWithoutClinicalBody } from "./../professional/cards-without-clinical-body";
import { DateTime } from "./datetime";
import { Location } from "./location";
import { Patient } from "./patient";
import { SelectProfessional } from "./select-professional";

// import smallMarker from './../../resources/marker-small-label.png';
import smallMarker from "./../../resources/marker-new-label-close.png";
import bigMarker from "./../../resources/marker-big-label.png";
import newMarker from "./../../resources/marker-new-label-mini.png";
import { Typography, Divider } from "@material-ui/core";
import { SelectInstitute } from "./select-institute";

export class Specialty extends React.Component {
  constructor(props) {
    super(props);

    if (this.props.areas.length == 0)
      console.warn(
        "Componente Specialty não deveria ser usado sem props `areas`"
      );

    this.state = {
      area: "",
      open: true
    };
  }

  handleArea = event => {
    let index = event.target.selectedIndex;
    let area = event.target[index].text;
    this.setState({
      index: event.target.value,
      area
    });

    if (this.props.manager)
      this.props.manager.publish("onSelectExam", event.target.value);

    this.props.setField("specialty", event.target.value);
    this.props.next(this.props.index);
  };

  handleSpecialty = event => {
    let specialty = event.target.value;
    this.setState({
      specialty
    });
  };

  onNext = () => {
    this.props.next(this.props.index);
  };

  onOpen = () => {
    this.setState({ open: true }, () => {
      this.props.scrollToTop("agendamento-accordion-heading-1");
    });
  };

  onClose = () => {
    this.setState({ open: false });
  };

  render() {
    let summary,
      specialties = this.props.specialties.consult;
    if (this.state.open) summary = "Veja aqui a lista de opções";
    else {
      if (this.state.area != "") summary = this.state.area;
      else if (this.props.defaultArea) {
        let found = this.props.areas.find(
          area => area.codEspecialidade == this.props.defaultArea
        );
        summary = found.descricaoEspecialidade;
      } else summary = "Veja aqui a lista de opções";
    }

    return (
      <div>
        <Panel.Heading style={{ backgroundColor: "#EEE" }}>
          <Panel.Title toggle>
            <Media>
              <Media.Left align="middle">1</Media.Left>
              <Media.Body>
                <Media.Heading>ESPECIALIDADE</Media.Heading>
                <small>{summary}</small>
              </Media.Body>
            </Media>
          </Panel.Title>
        </Panel.Heading>
        <Panel.Collapse onEnter={this.onOpen} onExit={this.onClose}>
          <Panel.Body>
            <div className="form-group">
              {/* <label htmlFor='input-agendamento-area'>Área</label> */}
              <select
                id="input-agendamento-area"
                className="form-control form-control-lg"
                onChange={this.handleArea}
                value={this.props.defaultArea ? this.props.defaultArea : ""}
              >
                <option value="" disabled>
                  Selecione a Especialidade
                </option>
                {this.props.areas.map((area, key) => (
                  <option key={key} value={area.codEspecialidade}>
                    {area.descricaoEspecialidade}
                  </option>
                ))}
              </select>
            </div>
            {specialties.length > 0 && (
              <div className="form-group">
                <label htmlFor="input-agendament-especialidade">
                  Especialidade
                </label>
                <select
                  id="input-agendamento-especialidade"
                  className="form-control form-control-lg"
                  onChange={this.handleSpecialty}
                  value={this.state.specialty}
                >
                  <option value="" disabled>
                    Selecione a Especialidade
                  </option>
                  {specialties.map((specialty, key) => (
                    <option key={key} value={specialty}>
                      {specialty}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </Panel.Body>
        </Panel.Collapse>
      </div>
    );
  }
}

Specialty.defaultProps = {
  areas: [],
  specialties: {
    consult: []
  }
};

export class TestSpeciality extends React.Component {
  bigMarkerIcon = {
    url: newMarker,
    anchor: { x: 24, y: 80 }
  };

  smallMarkerIcon = {
    url: smallMarker,
    anchor: { x: 24, y: 80 }
  };

  afterMarkerIcon = {
    url: bigMarker,
    anchor: { x: 128, y: 169 }
  };

  constructor(props) {
    super(props);
    this.state = {
      professionals: {
        corpoClinico: [
          {
            nomeProfissional: "João da Silva",
            cpfProfissional: "234.564.566-66"
          }
        ]
      },
      loading: {
        location: false
      },
      activeKey: "1",
      disable: true,
      isOpen: false,
      openKey: "",
      buttonScheduleValue: "AGENDAR",
      estabelecimentos: null
    };

    // Get current date: (default startDate)
    let startDate = moment();
    let endDate = moment().add(30, "days");

    // TODO: 3VS - nome dos parâmetros deveria ser consistente.
    this.formdata = {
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
      startDate: startDate.format("DD/MM/Y"),
      endDate: endDate.format("DD/MM/Y")
    };
  }

  componentDidMount() {
    this.props.getSpecialties();
    window.addEventListener("beforeunload", this.onUnload);
    const formdata = null; //loadObjectFromSession("scheduleData")
    if (formdata) {
      this.formdata = formdata;
      this.setState({ disable: !("specialty" in this.formdata) });
    }

    this.setVerticalBorder();
  }

  componentWillUnmount() {
    window.removeEventListener("beforeunload", this.onUnload);
  }

  onUnload = () => {
    // saveObjectToSession(this.formdata, "scheduleData")
  };

  getSpecialties = area => {
    // this.setState({specialties: this.specialties})
    return new Promise(resolve => resolve());
  };

  getInstitutes = () => {
    const { neighborhood, city, state, specialty } = this.formdata;
    const data = pickBy({
      tipoEvento: 1,
      codEspecialidade: specialty,
      uf: state,
      cidade: city,
      bairro: neighborhood
    });

    this.props.getInstitutes(data);
  };

  getLatLng = address => {
    this.setState({ loading: { ...this.state.loading, location: true } });
    this.props.geocodeAddress(address).then(() => {
      this.props.mapLocation.address_components.map(component => {
        if (component.types.indexOf("sublocality") > -1)
          this.formdata.neighborhood = component.short_name;
        else if (component.types.indexOf("administrative_area_level_2") > -1)
          this.formdata.city = component.short_name;
        else if (component.types.indexOf("administrative_area_level_1") > -1)
          this.formdata.state = component.short_name;
      });

      this.formdata.latitude = this.props.center.lat;
      this.formdata.longitude = this.props.center.lng;
      setTimeout(() => {
        this.setState({ loading: { ...this.state.loading, location: false } });
      }, 1000);

      this.getInstitutes();
    });
  };

  getLocation = (latitude, longitude) => {
    this.setState({ loading: { ...this.state.loading, location: true } });
    this.props.geocodeCoordinate(latitude, longitude).then(location => {
      location.address_components.map(component => {
        if (component.types.indexOf("sublocality") > -1)
          this.formdata.neighborhood = component.short_name;
        else if (component.types.indexOf("administrative_area_level_2") > -1)
          this.formdata.city = component.short_name;
        else if (component.types.indexOf("administrative_area_level_1") > -1)
          this.formdata.state = component.short_name;
      });

      this.formdata.latitude = location.geometry.location.lat;
      this.formdata.longitude = location.geometry.location.lng;
      setTimeout(() => {
        this.setState({ loading: { ...this.state.loading, location: false } });
      }, 1000);

      this.getInstitutes();
    });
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
    if (index === "specialty") this.getInstitutes();
    // else if (index === "professionalId")
    //   this.get
  };

  getProfessionals = institute => {
    const params = {
      codEstabelecimento: institute.codEstabelecimento,
      codEndereco: institute.codEndereco,
      tipoEvento: this.formdata.event,
      codEspecialidade: this.formdata.specialty,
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
      tipoOperacao: this.formdata.operation,
      tipoEvento: this.formdata.event,
      codEspecialidade: this.formdata.specialty,
      codEstabelecimento: this.formdata.selectedEstablishmentId,
      // codProfissional: this.formdata.professionalId,
      codEndereco: this.formdata.selectedAddressId,
      dataAgendamento: this.formdata.reservationDate,
      horaAgendamento: this.formdata.reservationTime.replace(":", ""),
      idBeneficiario: this.formdata.patient ? this.formdata.patient.id : null,
      nomeProfissional: this.formdata.searchName,
      crm: this.formdata.crm
    };

    this.setState({ buttonScheduleValue: "AGENDANDO..." });

    this.props
      .postReservation(params, this.formdata.exclude)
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
      if (!(name in this.formdata && this.formdata[name])) {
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

  toggleOpen = (key, data) => {
    this.setState(
      {
        isOpen: open && (key == this.state.openKey ? !this.state.isOpen : true),
        openKey: key
      },
      () => {
        if (this.setFieldNoFetch && data) {
          this.setFieldNoFetch("establishmentId", data.codEstabelecimento); // show place in form
          this.setFieldNoFetch("addressId", data.codEndereco); // show place in form
          return this.getProfessionals(data);
        }
      }
    );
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
              next={this.onNext}
              closeModalProfessional={this.closeModalProfessional}
              data={this.formdata}
            />
          ))}
        </Grid>
      </div>
    );
  };

  closeModalProfessional = () => {
    this.setState({ isOpen: false });
  };

  openModalProfessional = () => {
    this.setState({ isOpen: true });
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

  onSelectedPatient(patient) {
    this.state.manager.publish("onSelectPatient", patient);
  }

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
        <ProppedMap
          center={this.props.center}
          locations={this.props.institutes}
          selected={this.formdata.selectedEstablishmentId} // Usado apenar forçar o render.
        >
          {this.renderMapLocations}
        </ProppedMap>

        {this.state.isOpen && this.renderModalProfessionals()}
        <div>
          <PanelGroup
            accordion
            id="agendamento-accordion"
            activeKey={this.state.activeKey}
            onSelect={this.handleSelect}
          >
            <Panel eventKey="1">
              <Specialty
                index="1"
                next={this.onNext}
                areas={this.props.specialties.consult}
                defaultArea={this.formdata.specialty}
                specialties={this.state.specialties}
                getSpecialties={this.getSpecialties}
                setField={this.setField}
                scrollToTop={this.scrollToTop}
              />

              {this.renderCheckedIcon(["specialty"])}
              {this.renderErrorIcon("codEspecialidade")}
              {this.renderArrowIcon(1)}
            </Panel>
            <Panel eventKey="2" className={canDisable}>
              {/* <div className="border-topping"></div> */}
              {this.state.loading["location"] && (
                <div
                  className="loader"
                  style={{
                    position: "absolute",
                    borderTop: "5px solid #9445bd",
                    left: "21px",
                    top: "17px",
                    width: "58px",
                    height: "58px",
                    zIndex: "5"
                  }}
                />
              )}
              <Location
                index="2"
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
              {/* 
              <SelectProfessional
                professionals={this.props.professionals}
                toggleOpen={this.toggleOpen}
                formdata={this.formdata}
                openModalProfessional={this.openModalProfessional}
                closeModalProfessional={this.closeModalProfessional}
                setField={this.setField}
              /> */}

              <DateTime
                // index="3"
                next={this.onNext}
                setField={this.setField}
                defaultStart={this.formdata.startDate}
                defaultEnd={this.formdata.endDate}
                // scrollToTop={this.scrollToTop}
              />

              {this.renderCheckedIcon([
                "establishmentId",
                "reservationDate",
                "reservationTime"
              ])}
              {this.renderErrorIcon("codEstabelecimento")}
              {this.renderArrowIcon(2)}
            </Panel>
            <Panel eventKey="3" className={canDisable}>
              {/* <div className="border-topping"></div> */}
              <Patient
                index="3"
                next={this.onNext}
                patients={this.props.patients}
                defaultPatient={this.formdata.patient}
                setField={this.setFieldNoFetch}
                scrollToTop={this.scrollToTop}
                manager={this.props.manager}
                onSelectedPatient={this.onSelectedPatient}
              />

              {this.renderCheckedIcon(["patient"])}
              {this.renderErrorIcon("idBeneficiario")}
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
              {this.state.buttonScheduleValue}
            </Button>
            {/* <Button className="btn btn-primary-light" type="submit" onClick={() => this.props.openModal({idSelected: 1})}>AGENDAR COM MODAL</Button> */}
            <p>Complete os passos para agendar</p>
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
    specialties: state.specialties,
    neighborhoods: state.neighborhoods,
    institutes: state.institutes,
    address: address,
    center: center,
    mapLocation: location,
    professionals: state.professionals.professionals,
    selectedProfessional: state.professionals.selected,
    reservationId: state.schedule.id,
    reservationError: state.schedule.error
  };
};
const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      geocodeAddress,
      getSpecialties,
      getInstitutes,
      getNeighborhoods,
      getProfessionals,
      postReservation,
      cancelReservation,
      geocodeCoordinate,
      cleanProfessionals
    },
    dispatch
  );

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(withRouter(TestSpeciality));
