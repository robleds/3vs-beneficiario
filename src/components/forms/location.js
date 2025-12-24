import React from "react";
import { Image, Media, Panel, Row, Col, Glyphicon } from "react-bootstrap";
import SearchBar from "./searchbar";

import moment from "moment";

export class Location extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      manual: false,
      manualAddress: null,
      geolocationAvailable: "geolocation" in navigator,
      addressValue: "",
      open: false
    };
  }

  getLocation = event => {
    // navigator.getCurrentPosition((position) => {
    //     console.log(position.coords)
    // })

    // A coordenada abaixo deveria vir do navigator!
    // Dado mocked, centralizado no escritório da 3VS
    this.props.getLocation(-22.907667, -43.177175);
  };

  handleField = event => {
    this.setState({
      [event.target.name]: event.target.value,
      manualAddress: null
    });
  };

  toggleManual = () => {
    this.setState({
      manual: !this.state.manual
    });
  };

  confirmAddress = () => {
    this.setState({
      manualAddress: `${this.state.address} - ${this.state.borough}`
    });
  };

  onNext = () => {
    if (this.state.manual) {
      let address = `${this.state.address} - ${this.state.borough}, ${
        this.state.city
      }, ${this.state.state}`;
      this.props.getLatLng(address);
      this.props.next(this.props.index);
    } else {
      if (this.state.cep.length == 8) {
        this.props.getLatLng(this.state.cep);
        this.props.next(this.props.index);
      }
    }
  };

  onOpen = () => {
    this.setState({ open: true }, () => {
      this.props.scrollToTop("agendamento-accordion-heading-2");
    });
  };

  onClose = () => {
    this.setState({ open: false });
  };

  render() {
    let summary = this.props.summary || "Digite local desejado";
    let extraSummary = [];
    if (this.props.date && this.props.time) {
      let date = moment(this.props.date, "DD/MM/Y").format(
        "D [de] MMMM [de] YYYY [às]"
      );
      summary = `${date} ${this.props.time}`;
      if (!this.state.open) {
        extraSummary[0] = this.props.selected;
        // extraSummary[1] = this.props.address
      }
    }

    return (
      <div>
        <Panel.Heading style={{ backgroundColor: "#EEE" }}>
          <Panel.Title toggle>
            <Media>
              <Media.Left align="middle">
                2
                {/* <Image src="https://cdn4.iconfinder.com/data/icons/maps-and-navigation-solid-icons-vol-1/72/19-512.png" height="32px"/> */}
              </Media.Left>

              <Media.Body>
                <Media.Heading>MÉDICO</Media.Heading>
                <small>{summary}</small>
                {extraSummary &&
                  extraSummary.map((elem, index) => (
                    <div key={index}>
                      <small>{elem}</small>
                    </div>
                  ))}
              </Media.Body>
            </Media>
          </Panel.Title>
        </Panel.Heading>
        <Panel.Collapse onEntered={this.onOpen} onExited={this.onClose}>
          <Panel.Body>
            <Row className="autosuggest">
              <Col sm={12}>
                <SearchBar
                  getLatLng={this.props.getLatLng}
                  gps={this.getLocation}
                />
              </Col>
            </Row>
          </Panel.Body>
        </Panel.Collapse>
      </div>
    );
  }
}

Location.defaultProps = {
  areas: [],
  specialties: []
};

export default Location;
