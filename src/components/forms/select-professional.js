import React from "react";
import { Panel, Image } from "react-bootstrap";

import avatarDefault from "./../../resources/avatar-default.png";

export class SelectProfessional extends React.Component {
  state = {
    itemActive: null,
    listOpen: false
  };

  componentDidMount() {
    this.closeListOutside();
  }

  componentWillReceiveProps(nextProps) {
    if (
      "establishmentId" in nextProps.formdata &&
      nextProps.formdata.establishmentId &&
      nextProps.professionals
    ) {
      let found = false;
      nextProps.professionals.map((item, index) => {
        if (
          item.idEstabelecimento == nextProps.formdata.establishmentId &&
          item.codEndereco == nextProps.formdata.addressId
        ) {
          this.setState({ itemActive: index });
          found = true;
        }
      });

      if (!found) this.setState({ itemActive: null });
    }
  }

  selectItem = (institute, key) => {
    this.props.toggleOpen(institute.idEstabelecimento, institute);
    this.props.openModalProfessional();

    this.setState({
      itemActive: key,
      listOpen: false
    });
  };

  openList = () => {
    this.setState({ listOpen: true });
  };

  closeListOutside = () => {
    document.addEventListener("click", event => {
      let inside = false,
        elementsRequired = [
          ".wrapper-select-professional",
          ".select-professional",
          ".wrapper-select-review",
          ".item"
        ];

      elementsRequired.map(elementClass => {
        if (event.target.closest(elementClass)) inside = true;
      });

      if (!inside) this.setState({ listOpen: false });
    });
  };

  clear = () => {
    this.props.setField("establishmentId", null);
    this.props.setField("reservationTime", null);
    this.props.setField("reservationDate", null);

    this.props.closeModalProfessional();
    this.setState({ itemActive: null, listOpen: false });
  };

  renderList = () => {
    if (this.props.professionals && this.state.listOpen) {
      return this.props.professionals.map((professional, key) => {
        return (
          <div
            key={key}
            onClick={() => this.selectItem(professional, key)}
            className={`item ${this.state.itemActive == key && "active"}`}
          >
            <Image
              src={avatarDefault}
              circle
              style={{ width: 40, height: 40 }}
            />
            <div>
              <p style={{ margin: "0 0 0 10px", fontSize: 12 }}>
                {professional.nomeProfissional}
              </p>
              {/* <p style={{margin: '0 0 0 10px', fontSize: 10}}>{("endereco" in professional) ? professional.endereco : "Av das Américas, 500. Barra da Tijuca, RJ"}</p> */}
            </div>
          </div>
        );
      });
    } else if (
      this.props.professionals &&
      !this.state.listOpen &&
      this.state.itemActive != null
    ) {
      return (
        <div
          className="wrapper-select-review"
          style={{
            position: "absolute",
            padding: "5px 10px",
            marginBottom: 8,
            marginTop: -38,
            marginLeft: 2,
            color: "#555",
            width: 226,
            height: 30,
            backgroundColor: "#fff",
            display: "flex",
            cursor: "pointer"
          }}
        >
          <div style={{ display: "flex" }} onClick={this.openList}>
            <div
              style={{
                marginTop: -11,
                border: "2px solid #00a9d0",
                borderRadius: 50,
                width: 39,
                height: 39
              }}
            >
              <Image
                src={avatarDefault}
                circle
                style={{ width: 35, height: 35 }}
              />
            </div>
            <div
              style={{
                marginLeft: 5,
                fontSize: 10,
                lineHeight: "17px",
                overflow: "hidden",
                paddingRight: 10,
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                width: 150
              }}
            >
              {this.state.itemActive != null &&
                this.props.professionals[this.state.itemActive]
                  .nomeEstabelecimento}
            </div>
          </div>
          <div
            onClick={this.clear}
            style={{
              position: "absolute",
              right: 0,
              width: 30,
              height: 30,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              alignSelf: "center",
              bottom: 3
            }}
          >
            x
          </div>
        </div>
      );
    } else if (!this.props.professionals) {
      return (
        <div
          style={{
            position: "absolute",
            padding: "5px 10px",
            marginBottom: 8,
            marginTop: -32,
            marginLeft: 2,
            color: "#555",
            width: 226,
            height: 30,
            backgroundColor: "#fff",
            display: "flex",
            cursor: "pointer"
          }}
        >
          É necessário informar o props professionals
        </div>
      );
    }
  };

  render() {
    return (
      <Panel.Collapse>
        <Panel.Body>
          <div className="wrapper-select-professional">
            <div className="form-group" style={{ marginBottom: 0 }}>
              <input
                autoFocus
                // ref={(input) => { this.nameInput = input; }}
                style={{ height: 50 }}
                onClick={this.openList}
                className="form-control form-control-lg"
                placeholder={
                  this.state.itemActive == null
                    ? "Escolha seu médico aqui"
                    : this.props.professionals
                    ? this.props.professionals[this.state.itemActive]
                        .nomeEstabelecimento
                    : ""
                }
              />
            </div>
            <div className="select-professional">{this.renderList()}</div>
          </div>
        </Panel.Body>
      </Panel.Collapse>
    );
  }
}
