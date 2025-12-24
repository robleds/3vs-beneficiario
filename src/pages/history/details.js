import React from "react";
import "./../../sass/details.scss";
import avatarDefault from "./../../resources/avatar-default-3.png";
import avatarDefault_icon_1 from "./../../resources/avatar-default-icon-1.png";
import avatarDefault_icon_2 from "./../../resources/avatar-default-icon-2.png";
import avatarDefault_icon_3 from "./../../resources/avatar-default-icon-3.png";
import avatarDefault_patience from "./../../resources/avatar-user-default.png";

const avatarBeneficiario = id => {
  switch (id) {
    case 2:
      return avatarDefault_icon_1;
    case 3:
      return avatarDefault_icon_2;
    case 4:
      return avatarDefault_icon_3;
    case 5:
      return avatarDefault_patience;
    default:
      return avatarDefault_icon_1;
  }
};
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

const details = props => (
  <div className="col-sm-12 totalDetails">
    <div className="Details col-sm-12" key={props.detail.idAgendamento}>
      <div className="col-sm-12">
        <div className="col-sm-6 topCardLeft">
          <h2 className="cardTittle">
            {props.detail.tipoEvento}:{" "}
            {props.detail.tipoEvento === "Exames"
              ? props.detail.listaProcedimentos[0].descricao
              : props.detail.especialidade}
          </h2>
          <p
            style={{
              color: switchColor(props.detail.statusAgendamento.split(" ", 1))
            }}
          >
            <span>
              {printStatusModificated(
                props.detail.statusAgendamento.split(" ", 1)
              )}
            </span>
          </p>
        </div>
        <div className="col-sm-6 statusTitle">
          <h2>{props.detail.dataAgendada}</h2>
          <p>
            {props.detail.tipoDia} {props.detail.horaAgendada}
          </p>
        </div>
      </div>
      <div className="col-sm-6 dadosCard">
        {/* FIXME: AJUSTAR HERANÇA PROFILE FOTO */}
        <div className="dadosCardImg">
          <img src={avatarBeneficiario(5)} style={{ width: 130 }} />
        </div>
        <div>
          <br />
          <p>
            Paciente: <span> {props.detail.nomeBeneficiario} </span>
          </p>
          <p>
            CPF: <span> {props.detail.cpf} </span>
          </p>
        </div>
      </div>
      <div className="col-sm-6 statusPayment">
        <h3>
          <i
            className={"fas fa-check-circle"}
            value={props.detail.statusAgendamento.split(" ", 1)}
            style={{
              opacity:
                props.detail.statusAgendamento.split(" ", 1) == "Confirmado"
                  ? "1"
                  : "0",
              color:
                props.detail.statusAgendamento.split(" ", 1) == "Confirmado"
                  ? "#008b00"
                  : "#8d8d8d"
            }}
          />
          <i
            className={"fas fa-exclamation-triangle"}
            style={{
              opacity:
                props.detail.statusAgendamento.split(" ", 1) == "Agendado"
                  ? "1"
                  : "0",
              color:
                props.detail.statusAgendamento.split(" ", 1) == "Agendado"
                  ? "#b7a12e"
                  : "#8d8d8d"
            }}
          />
          <span> R$ {props.detail.valorEvento} </span>
        </h3>
      </div>
      <div className="col-sm-12 dadosCardBtn">
        <button disabled type="button" className="btn btn-success">
          Pagar
        </button>
        {/* <button  type="button" className='btn btn-primary' onClick={() => props.handleModalRemarcar(props.detail)} disabled={props.detail.tipoEvento === 'Exames'}>Remarcar</button>
                <button type="button" className='btn btn-danger' onClick={() => props.cancel(props.detail.idAgendamento)}>Cancelar</button> */}
        {/* <button type='button' className="fas fa-ellipsis-v"></button> */}
      </div>
    </div>
    {/* <div className='preparation' >
            <h3> Preparo </h3>
            <hr />
            <p>"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium,
            totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta
            sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia
            consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui
            dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora
            incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum
            exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? 
            Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur,
            vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?"
            </p>
        </div> */}
    <div className="infoLocation col-sm-12">
      <h3> Informações sobre o local </h3>
      <hr />
      <div>
        <div className="col-sm-4">
          <img src={avatarDefault} style={{ width: "100%" }} />
        </div>
        <div>
          {/* <p>{props.detail.tipoDia}, {props.detail.dataAgendada} as {props.detail.horaAgendada}</p> */}
          <p>
            Unidade:{" "}
            <span>
              {props.detail.tipoEvento === "Exames"
                ? props.detail.listaProcedimentos[0].nomeEstabelecimento
                : props.detail.nomeEstabelecimento}
            </span>
            <br />
            Endereço:{" "}
            <span>
              {props.detail.tipoEvento === "Exames"
                ? props.detail.listaProcedimentos[0].endereco
                : props.detail.endereco}
            </span>
            <br />
            Bairro:{" "}
            <span>
              {props.detail.tipoEvento === "Exames"
                ? props.detail.listaProcedimentos[0].bairro
                : props.detail.bairro}
            </span>
            <br />
            Cidade:{" "}
            <span>
              {props.detail.tipoEvento === "Exames"
                ? props.detail.listaProcedimentos[0].cidade
                : props.detail.cidade}
            </span>
            <br />
            Telefone: <span>21 2234-5587</span>
            <br />
          </p>
          <button
            onClick={() => {
              //  props.seeRoute(String(props.detail.latitude+','+props.detail.longitude));
              props.detail.tipoEvento === "Exames"
                ? window.open(
                    "https://www.google.com/maps/dir/Current+Location/" +
                      props.detail.listaProcedimentos[0].endereco,
                    "_blank"
                  )
                : window.open(
                    "https://www.google.com/maps/dir/Current+Location/" +
                      props.detail.endereco,
                    "_blank"
                  );
              // props.detail.tipoEvento === 'Exames' ? window.open('https://www.google.com/maps/dir/Current+Location/'+props.detail.listaProcedimentos[0].latitude+','+props.detail.listaProcedimentos[0].longitude,'_blank')
              //  : window.open('https://www.google.com/maps/dir/Current+Location/'+props.detail.latitude+','+props.detail.longitude,'_blank')
            }}
            type="button"
            className="btn btn-success"
          >
            Como Chegar
          </button>
        </div>
        {/* <div className='col-sm-12'>
                    <button type="button" className='btn btn-success'>Como Chegar</button>
                </div> */}
      </div>
      {/* <div  className='col-sm-4'>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14700.045460125424!2d-43.2386382302246!3d-22.912951650000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m3!3e0!4m0!4m0!5e0!3m2!1spt-BR!2sbr!4v1532928494526" width="100%" height="100%" frameBorder="0" ></iframe>
            </div> */}
    </div>
    {/* <div className='col-sm-12' onClick={ props.closeModal }>
            <i className="fas fa-undo-alt" ></i><p> Voltar</p>
        </div> */}
  </div>
);

export default details;
