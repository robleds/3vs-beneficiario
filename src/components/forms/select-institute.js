import React from "react";
import { Panel, Image } from "react-bootstrap";
import isEqual from "lodash/isEqual";

import avatarDefault from "./../../resources/avatar-default.png";

export class SelectInstitute extends React.Component {
  state = {
    itemActive: null,
    listOpen: false
  };

  componentDidMount() {
    this.closeListOutside();
  }

  componentWillReceiveProps(nextProps) {
    if (!isEqual(nextProps.institutes, this.props.institutes)) {
      this.setState({
        itemActive: null,
        listOpen: false
      });
    }
  }

  selectItem = (institute, key) => {
    this.props.toggleOpen(institute.codEstabelecimento, institute, false);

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

  renderList = () => {
    if (this.props.institutes && this.state.listOpen) {
      return this.props.institutes.map((institute, key) => {
        return (
          <div
            key={key}
            onClick={() => this.selectItem(institute, key)}
            className={`item ${this.state.itemActive == key && "active"}`}
          >
            <div>
              <p style={{ margin: "0 0 0 10px", fontSize: 12 }}>
                {institute.nomeEstabelecimento}
              </p>
              <p style={{ margin: "0 0 0 10px", fontSize: 10 }}>
                {institute.endereco}
              </p>
            </div>
          </div>
        );
      });
    } else if (
      this.props.institutes &&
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
                this.props.institutes[this.state.itemActive]
                  .nomeEstabelecimento}
            </div>
          </div>
        </div>
      );
    }
  };

  render() {
    // if (window.innerWidth < 767) return null;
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
                    ? "Escolha o instituto aqui"
                    : this.props.institutes
                    ? this.props.institutes[this.state.itemActive]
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
