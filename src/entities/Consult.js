import startCase from "lodash/startCase";
import lowerCase from "lodash/lowerCase";

import { Event } from "./Event";

export class Consult extends Event {
  constructor(data) {
    super(data);
    this.title = data.especialidade;
    this.laboratory = startCase(lowerCase(data.nomeEstabelecimento));
    this.address = startCase(lowerCase(data.endereco));
  }
}
