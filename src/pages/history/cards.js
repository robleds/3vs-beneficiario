import React from "react";
import moment from "../../lib/moment";

const Cards = props => (
  <div className="col-sm-12">
    {props.data &&
      props.data.reverse().map((item, i) => {
        const today = moment();
        if (item.dataAgendada) {
          const scheduleDate = moment(item.dataAgendada, "DD/MM/YYYY");
          const dateDiff = scheduleDate.diff(today, "days");
          if (dateDiff >= 0) return null;
        } else if (item.tipoEvento === 'Exames') {
          const creationDate = moment(item.dtCriacao, 'DD/MM/YYYY')
          const dateDiff = today.diff(creationDate, "days");
          if (dateDiff < 5) return null
        }

        const switchColor = status => {
          switch (status[0]) {
            case "Confirmado":
              return "#008b00";
            case "Agendado":
              return "#b7a12e";
            case "Reagendamento":
              return "#b7a12e";
            case "Realizado":
              return "8d8d8d";
            default:
              return "#8d8d8d";
          }
        };

        const printStatusModificated = status => {
          switch (status[0]) {
            case "Confirmado":
              return "Agendamento Confirmado";
            case "Agendado":
              return "Aguardando Pagamento";
            case "Reagendamento":
              return "Reagendamento";
            case "Realizado":
              return "Realizado";
            default:
              return "";
          }
        };

        return (
          <div
            key={i}
            className={
              (props.state === "Exame" ? props.state + "s" : props.state) ===
              item.tipoEvento
                ? "show"
                : "hide"
            }
          >
            <div
              className="Cards col-sm-12"
              key={item.idAgendamento}
              className={
                props.showModal
                  ? "Cards disabled col-sm-12 col-lg-6"
                  : "Cards col-sm-12 col-lg-6"
              }
              style={{
                borderColor: switchColor(item.statusAgendamento.split(" ", 1))
              }}
            >
              <div className="col-sm-12">
                <div className="col-sm-7 topCardLeft">
                  <h3 className="cardTittle">
                    {item.tipoEvento === "Exames"
                      ? item.listaProcedimentos[0].descricao
                      : item.especialidade}
                  </h3>
                  <label className="cardData">{item.dataAgendada}</label>
                  <p className="cardHora">
                    {item.horaAgendada}
                    <span> (Chegar 30 min adiantado)</span>
                  </p>
                </div>
                <div className="col-sm-5 statusPagamento">
                  <p>
                    {""}
                    <span
                      style={{
                        color: switchColor(item.statusAgendamento.split(" ", 1))
                      }}
                    >
                      {printStatusModificated(
                        item.statusAgendamento.split(" ", 1)
                      )}
                    </span>
                  </p>
                  <h3>
                    <i
                      className={"fas fa-check-circle"}
                      value={item.statusAgendamento.split(" ", 1)}
                      style={{
                        opacity:
                          item.statusAgendamento.split(" ", 1) == "Confirmado"
                            ? "1"
                            : "0",
                        color:
                          item.statusAgendamento.split(" ", 1) == "Confirmado"
                            ? "#008b00"
                            : "#8d8d8d",
                        float:
                          item.statusAgendamento.split(" ", 1) == "Confirmado"
                            ? ""
                            : "left"
                      }}
                    />
                    <i
                      className={"fas fa-exclamation-triangle"}
                      style={{
                        opacity:
                          item.statusAgendamento.split(" ", 1) == "Agendado"
                            ? "1"
                            : "0",
                        color:
                          item.statusAgendamento.split(" ", 1) == "Agendado"
                            ? "#b7a12e"
                            : "#8d8d8d",
                        float:
                          item.statusAgendamento.split(" ", 1) == "Agendado"
                            ? ""
                            : "left"
                      }}
                    />
                    <span> R$ {item.valorEvento}</span>
                  </h3>
                </div>
              </div>
              <div className="col-sm-12 dadosCard">
                <p>
                  {/* Consulta com:<span></span> <br /> */}
                  Paciente:<span> {item.nomeBeneficiario} </span> <br />
                  Local:
                  <span>
                    {" "}
                    {item.tipoEvento === "Exames"
                      ? item.listaProcedimentos[0].nomeEstabelecimento
                      : item.nomeEstabelecimento}{" "}
                  </span>
                </p>
              </div>
              <div className="col-sm-12 dadosCard">
                <button
                  type="button"
                  className="btn btn-details"
                  onClick={() => props.handleModal(item)}
                >
                  Detalhes
                </button>
                {/* <button disabled type="button" className='btn btn-success'>Pagar</button> */}
              </div>
            </div>
          </div>
        );
      })}
  </div>
);

export default Cards;
