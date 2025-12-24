import React, { Component } from "react";
import { Media, Panel } from "react-bootstrap";
import AsyncAutoComplete from "../AsyncAutoComplete";

export default class SearchExams extends Component {
  state = {
    itemSelected: {}, // equal item in process
    itemsProcessed: []
  };

  componentDidMount() {
    this.props.manager.subscribe("onDoneLaboratories", laboratories => {
      this.props.manager.publish("onSelectExam", this.state.itemSelected);
    });

    this.props.manager.subscribe("onSelectExamProvider", provider => {
      this.setState({ provider });

      let descricaoExame = { ...this.state.provider };
      descricaoExame.exame = this.state.itemSelected.descricao;
      this.setState({ descricaoExame });
    });

    this.props.manager.subscribe("onCloseExamProvider", () => {
      this.setState({ provider: null });
    });

    this.props.manager.subscribe("onConfirmExamProvider", provider => {
      let { itemsProcessed } = this.state;
      itemsProcessed.push(provider);

      this.setState({
        itemsProcessed
      });
    });
  }

  selectItem = item => {
    // this.setState({ itemSelected: item, inputFocused: false, term: "" }, () => {
    //   this.props.manager.publish("onLoadLaboratories", item);

    //   // this.props.manager.publish('onSelectExam', item)
    // });
    this.setState({ itemSelected: item }, () => {
      this.props.manager.publish('onSelectExam', item)
    });

    this.props.setField("exam", item);
    this.onNext();
  };

  onNext = () => {
    this.props.next(this.props.index);
  };

  render() {
    let summary = this.state.itemSelected.label || "Escolha seu exame na lista";

    return (
      <React.Fragment>
        <Panel.Heading>
          <Panel.Title toggle>
            <Media>
              <Media.Left align="middle">1</Media.Left>
              <Media.Body>
                <Media.Heading>LISTA DE EXAMES</Media.Heading>
                <small>{summary}</small>
              </Media.Body>
            </Media>
          </Panel.Title>
        </Panel.Heading>
        <Panel.Collapse onEnter={this.onOpen} onExit={this.onClose}>
          <Panel.Body style={{ color: "#646469" }}>
            <AsyncAutoComplete
              autoFocus
              loadOptions={this.props.loadOptions}
              placeholder="Digite aqui"
              noOptionsMessage={() => "Qual exame deseja realizar?"}
              onChange={this.selectItem}
            />
          </Panel.Body>
        </Panel.Collapse>
      </React.Fragment>
    );
  }
}
