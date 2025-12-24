import React from "react";
import Card from "../../resources/cartao_3vs_epharma.jpg";

const PharmaCardMobile = ({ cpf, maskCpf, name }) => {
  return (
    <div style={{ width: "100%", height: "auto" }}>
      <img style={{ width: "90%"}} src={Card} />
      <span style={{ position: "absolute", top: "48%", left: "25px" }}>
        IDENTIFICADOR: <b>3VS</b>
      </span>
      <span
        style={{
          position: "absolute",
          top: "62%",
          left: "25px",
          fontFamily:"sans-serif",
          fontWeight: "bold",
          fontSize: "27px"
        }}
      >
        {cpf ? maskCpf(cpf) : "0000 0000 000"}
        {/* {this.maskCpf(mockcpf)} */}
      </span>
      <span
        style={{
          position: "absolute",
          top: "75%",
          left: "25px",
          fontSize: "16px",
          textTransform:"uppercase"
        }}
      >
        {name}
      </span>
    </div>
  );
};

export default PharmaCardMobile;
