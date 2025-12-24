import startCase from "lodash/startCase";
import lowerCase from "lodash/lowerCase";
import get from "lodash/get";

import { toCurrency } from "../lib/currency";
import { PAYMENT_METHOD } from "../enums/schedule";

export class Event {
  constructor(d) {
    // console.log('......listaProcedimentos', d.listaProcedimentos[0]);
    this.id = d.idAgendamento;
    this.type = d.tipoEvento;
    this.date = d.dataAgendada; // DOUBT EXAM
    this.time = d.horaAgendada; // DOUBT EXAM
    this.value = toCurrency(d.valorEvento);
    this.paymentStatus =
      d.statusPagamento.charAt(0) + d.statusPagamento.slice(1).toLowerCase();
    this.paymentStatusCode = d.codStatusPagamento;
    this.paymentMethod = d.tipoPagamento == PAYMENT_METHOD.CARD && "Cartão";
    this.paymentId = get(d, 'dadosPagamento.numeroAutorizacao');
    this.pacient = startCase(lowerCase(d.nomeBeneficiario));
    this.doctor = get(d, "corpoClinico.nomeProfissional");
  }
}
