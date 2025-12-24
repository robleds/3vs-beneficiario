import lowerCase from "lodash/lowerCase";
import upperFirst from "lodash/upperFirst";
import startCase from "lodash/startCase";

import { Event } from "./Event";

export class Exam extends Event {
  constructor(data) {
    super(data);
    this.title = upperFirst(lowerCase(data.listaProcedimentos[0].descricao));
    this.laboratory = startCase(
      lowerCase(data.listaProcedimentos[0].nomeEstabelecimento)
    );
    this.address = startCase(lowerCase(data.listaProcedimentos[0].endereco));
    this.preparo = data.listaProcedimentos[0].preparo;
  }
}
