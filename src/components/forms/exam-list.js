import React, { Component } from "react";
import {
  Button,
  Glyphicon,
  Grid,
  Media,
  Panel,
  PanelGroup,
  Row,
  Col
} from "react-bootstrap";

export default class ExamList extends Component {
  state = {
    results: [],
    term: "",
    itemSelected: {}, // equal item in process
    itemsProcessed: [],
    pinMocked: {},
    previewButtons: false
  };

  static defaultProps = {
    exams: []
  };

  componentDidMount() {
    this.setState({ results: this.props.exams });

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
        itemsProcessed,
        previewButtons: true
      });
    });

    this.refs.focusInput.focus();
  }

  renderInput = () => {
    const onFocus = event => {
      this.setState({ inputFocused: true });
    };

    const onBlur = event => {
      const cardList = document.getElementById("card-list-wrapper");
      let nextFocused = event.relatedTarget;
      if (nextFocused && cardList.contains(nextFocused)) {
        nextFocused.addEventListener("blur", function _blur(event) {
          nextFocused.removeEventListener("blur", _blur);
          onBlur(event);
        });
      } else {
        this.setState({ inputFocused: false });
      }
    };

    return (
      <div className="form-group" style={{ marginBottom: 0 }}>
        <input
          ref={"focusInput"}
          onChange={this.handleSearch}
          onFocus={onFocus}
          onBlur={onBlur}
          className="form-control form-control-lg search"
          placeholder={"Escolha na lista"}
        />
      </div>
    );
  };

  handleSearch = event => {
    let terms = event.target.value.split(" "),
      results = [],
      term;

    for (let i = 0; i < terms.length; i++) {
      term = terms[i];
      // Usa seu código (results para baixo)
      results = [
        ...results,
        ...this.props.exams.filter(exam => {
          let occurrence = exam.descricao.toString().toLowerCase();
          return occurrence.indexOf(term.toString().toLowerCase()) > -1;
        })
      ];
    }

    results = results.filter(function(item, index, inputArray) {
      return inputArray.indexOf(item) == index;
    });

    this.setState({ results, term });
  };

  renderItem = exam => {
    // const {descricao} = exam.descricao
    console.log(exam);
    return (
      <div className="list-result-item" key={exam.codProcedimento}>
        <b style={{ display: "block", marginBottom: 2 }}>
          {exam.descricaoEspecialidade}
        </b>
        {/* <p style={{fontSize: 9, marginBottom: 6}}>
                    PARA REALIZAÇÃO DO EXAME É NECESSÁRIO TER O
                    PEDIDO MÉDICO CARIMBADO E ASSINADO.
                </p> */}
        {/* <div style={{backgroundColor: '#dddddd', width: 150, padding: '3px 0 2px 0', fontSize: 9, textAlign: 'center'}}>NÃO NECESSITA HORA MARCADA</div> */}
        <button
          onClick={() => this.selectItem(exam)}
          className="btn btn-primary"
          style={{
            padding: "2px 12px",
            marginTop: 5,
            marginBottom: 10,
            borderRadius: 2
          }}
        >
          Selecionar
        </button>
        <hr style={{ marginTop: 2, marginBottom: 10 }} />
      </div>
    );
  };

  renderList = exams => {
    if (this.state.term == "" || exams.length == 0) exams = this.props.exams;
    const listExams = exams.map(this.renderItem);
    return (
      <div
        id="card-list-wrapper"
        className="card-list-wrapper"
        tabIndex="0"
        style={{
          backgroundColor: "#fff",
          padding: 10,
          maxHeight: 250,
          overflowY: "auto"
        }}
      >
        {listExams}
      </div>
    );
  };

  selectItem = item => {
    this.setState({ itemSelected: item, inputFocused: false, term: "" }, () => {
      this.props.manager.publish("onLoadLaboratories", item);

      // this.props.manager.publish('onSelectExam', item)
    });

    this.props.setField("exam", item);
    this.onNext();
  };

  onNext = () => {
    this.props.next(this.props.index);
  };

  render() {
    let summary = "Escolha seu exame na lista";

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
            {this.renderInput()}
            {(this.state.term != "" || this.state.inputFocused) &&
              this.renderList(this.state.results)}
          </Panel.Body>
        </Panel.Collapse>
      </React.Fragment>
    );
  }
}
