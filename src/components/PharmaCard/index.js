import React from "react";
import Card from "../../resources/cartao_3vs_epharma.jpg";

const PharmaCardWeb = ({ cpf, maskCpf, name }) => {
  return (
    <div style={{ width: "100%", height: "auto" }}>
      <img style={{ width: "480px" }} src={Card} />
      <span style={{ position: "absolute", top: "48%", left: "25px", fontSize: "18px" }}>
        IDENTIFICADOR: <b>3VS</b>
      </span>
      <span
        style={{
          position: "absolute",
          top: "60%",
          left: "25px",
          fontFamily: "sans-serif",
          fontWeight: "bold",
          fontSize: "40px"
        }}
      >
        {cpf ? maskCpf(cpf) : "0000 0000 000"}
        {/* {this.maskCpf(mockcpf)} */}
      </span>
      <span
        style={{
          position: "absolute",
          top: "74%",
          left: "25px",
          fontSize: "23px",
          textTransform: "uppercase"
        }}
      >
        {name}
      </span>
    </div>
  );
};

export default PharmaCardWeb;
