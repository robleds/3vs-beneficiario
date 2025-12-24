import { Consult } from "./Consult";
import { Exam } from "./Exam";
import moment from "../lib/moment";

import {
  EVENT_TYPE,
  SCHEDULE_FILTERS,
  SCHEDULE_ORDER_BY
} from "../enums/schedule";

export class Schedule {
  constructor(
    data,
    filter = SCHEDULE_FILTERS.ALL,
    orderBy = SCHEDULE_ORDER_BY.NEWEST
  ) {
    // console.log('*********', data);
    function dateDiff(date) {
      const dateFormat = "DD/MM/YYYY";
      return moment(date, dateFormat).diff(moment(), "days");
    }
    this.events = data
      .filter(
        d =>
          (filter === SCHEDULE_FILTERS.ALL || filter === d.tipoEvento) &&
          (d.tipoEvento === EVENT_TYPE.EXAM ||
            (d.tipoEvento === EVENT_TYPE.CONSULT &&
              // ((orderBy === SCHEDULE_ORDER_BY.NEWEST &&
              dateDiff(d.dataAgendada) >= 0))
        // (orderBy === SCHEDULE_ORDER_BY.OLDEST &&
        // dateDiff(d.dataAgendada) < 0))))
      )
      .map(d => {
        switch (d.tipoEvento) {
          case EVENT_TYPE.CONSULT:
            return new Consult(d);
          case EVENT_TYPE.EXAM:
            return new Exam(d);
        }
      });
  }
}
