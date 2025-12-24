import React from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Hidden from "@material-ui/core/Hidden";
import "./../../sass/create-schedule.scss";

import PharmaCardWeb from "../../components/PharmaCard/index";
import PharmaCardMobile from "../../components/PharmaCardMobile/index";

const _headerHeight = 0;
const _mapPercent = 0.82;
const _thumbPercent = 0.18;

class Vidalink extends React.Component {
  constructor(props) {
    super(props);
  }

  maskCpf = cpf => {
    const sanitizedCpf = cpf.replace(/\D/g, "");

    const newCpf = `${sanitizedCpf.substring(0, 4)} ${sanitizedCpf.substring(
      4,
      8
    )} ${sanitizedCpf.substring(8, 11)} `;

    return newCpf;
  };

  render() {
    // const mockcpf = "056.622.667-14"
    return (
      <React.Fragment>
        <main
          className="app-main"
          style={{ marginLeft: 0, backgroundColor: "white" }}
        >
          <div id="create-schedule" style={{ backgroundColor: "white" }}>
            <div className="consult-form-header">
              <h1>CARTÃO FARMÁCIA</h1>
              <button onClick={() => this.props.history.push("/new-dashboard")}>
                VOLTAR
              </button>
            </div>
            <Hidden xsDown>
              <PharmaCardWeb
                cpf= {this.props.cpf}
                maskCpf={this.maskCpf}
                name={this.props.nome}
              />
            </Hidden>
            <Hidden smUp>
              <PharmaCardMobile
                cpf= {this.props.cpf}
                maskCpf={this.maskCpf}
                name={this.props.nome}
              />
            </Hidden>
          </div>
        </main>
      </React.Fragment>
    );
  }
}

const mapStateToProps = state => ({
  cpf: state.auth.user.cpf,
  nome: state.auth.user.nome
});

const mapDispatchToProps = dispatch => bindActionCreators({}, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(Vidalink);
