import React, { Component, Fragment } from "react";
import {
  Row,
  Col,
  Image,
  Button,
  FormGroup,
  FormControl,
  Collapse
} from "react-bootstrap";

export class CardsWithoutClinicalBody extends Component {
  state = {
    index: 0,
    defaultOpen: true
  };

  componentDidMount() {
    this.props.setField("exclude", true);
  }

  handleDateChange = e => {
    if (this.props.setField) {
      this.props.setField("reservationTime", null);
      this.props.setField("reservationDate", e.target.value);
      this.props.setField(
        "professionalName",
        this.props.selectedProfessional.nomeProfissional
      );
      this.props.setField(
        "professionalId",
        this.props.selectedProfessional.idProfissional
      );
      this.props.setField(
        "searchName",
        this.props.selectedProfessional.nomePesquisa
      );
      this.props.setField(
        "crm",
        this.props.selectedProfessional.crm
      );
    }

    this.setState({
      index: e.target[e.target.selectedIndex].getAttribute("data-key")
    });
  };

  handleTimeChange = (horario, vaga) => {
    if (this.props.setField) {
      this.props.setField("selectedAddressId", this.props.data.addressId);
      this.props.setField(
        "selectedEstablishmentId",
        this.props.data.establishmentId
      );
      this.props.setField("reservationDate", vaga.data);
      this.props.setField("reservationTime", horario);
      this.props.setField(
        "professionalName",
        this.props.selectedProfessional.nomeProfissional
      );
      this.props.setField(
        "searchName",
        this.props.selectedProfessional.nomePesquisa
      );
      this.props.setField(
        "crm",
        this.props.selectedProfessional.crm
      );
    }

    this.props.closeModalProfessional();
    this.props.next(2);
  };

  render() {
    return (
      <div
        style={{
          padding: "0 15px",
          boxShadow: "5px 0 20px -1px rgba(0,0,0,.2)",
          backgroundColor: "#fff"
        }}
      >
        <Row style={{ padding: 10, cursor: "pointer" }}>
          <Col
            md={12}
            onClick={() =>
              this.setState({ defaultOpen: !this.state.defaultOpen })
            }
          >
            <div style={{ display: "flex" }}>
              <Image
                style={{ maxHeight: 84, marginRight: 15 }}
                src="http://www.haoc.org.br/img/noticias/72/real/129_401.jpg"
                responsive
                rounded
              />
              <div style={{ display: "inline-block" }}>
                <h3 style={{ marginBottom: 0, fontSize: 18, marginTop: 5 }}>
                  {this.props.selectedProfessional.nomeProfissional}
                </h3>
                {/* <p>Cardiologista</p> */}
                <p>{this.props.selectedProfessional.endereco}</p>
              </div>
            </div>
          </Col>
        </Row>

        <Collapse in={this.state.defaultOpen}>
          <Row style={{ marginBottom: 20, borderTop: "1px solid #c6ebfc" }}>
            <div style={{ padding: 10, position: "relative" }}>
              {this.props.selectedProfessional.vagas.length == 0 ? (
                <p style={{ fontSize: 11, fontWeight: 700 }}>
                  Médico sem horário disponível
                </p>
              ) : (
                <Fragment>
                  <Col md={4}>
                    <p style={{ fontSize: 11, fontWeight: 700 }}>
                      Selecione uma data para ver os horários disponiveis
                    </p>
                    <div className="container-date-professionals">
                      <FormGroup controlId="formControlsSelect">
                        <FormControl
                          componentClass="select"
                          placeholder="select"
                          onChange={this.handleDateChange}
                          style={{ fontWeight: 700 }}
                        >
                          <option selected disabled>
                            Escolha a data
                          </option>
                          {this.props.selectedProfessional.vagas.map(
                            (vaga, index) => {
                              return (
                                <option
                                  key={index}
                                  data-key={index}
                                  value={vaga.data}
                                  selected={
                                    this.state.index == index ? true : false
                                  }
                                >
                                  {vaga.data}
                                </option>
                              );
                            }
                          )}
                        </FormControl>
                      </FormGroup>
                    </div>
                  </Col>
                  <Col md={8} style={{ paddingBottom: 10 }}>
                    <p style={{ fontSize: 11, fontWeight: 700 }}>
                      Selecione seu horário
                    </p>
                    <div style={{ overflowY: "scroll", maxHeight: 125 }}>
                      {this.props.selectedProfessional.vagas[
                        this.state.index
                      ].horarios.map(horario => {
                        return (
                          <Button
                            className="btn btn-primary-rounded"
                            key={horario}
                            style={{ marginBottom: 10, marginRight: 10 }}
                            onClick={() =>
                              this.handleTimeChange(
                                horario,
                                this.props.selectedProfessional.vagas[
                                  this.state.index
                                ]
                              )
                            }
                          >
                            {horario}
                          </Button>
                        );
                      })}
                    </div>
                  </Col>
                  <div
                    style={{
                      width: 1,
                      position: "absolute",
                      backgroundColor: "#c6ebfc",
                      height: 115,
                      top: 0,
                      left: "33.33333333%"
                    }}
                  />
                </Fragment>
              )}
            </div>
          </Row>
        </Collapse>
      </div>
    );
  }
}
