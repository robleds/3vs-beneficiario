import {
  SCHEDULE_FILTERS,
  SCHEDULE_ORDER_BY
} from "../../../enums/schedule";

export const typeOptions = [
  {
    text: "Todas",
    value: SCHEDULE_FILTERS.ALL
  },
  {
    text: "Consultas",
    value: SCHEDULE_FILTERS.CONSULTS
  },
  {
    text: "Exames",
    value: SCHEDULE_FILTERS.EXAMS
  },
  {
    text: "Terapia",
    value: SCHEDULE_FILTERS.THERAPIES
  }
];

export const orderOptions = [
  {
    text: "Novas",
    value: SCHEDULE_ORDER_BY.NEWEST
  },
  {
    text: "Antigas",
    value: SCHEDULE_ORDER_BY.OLDEST
  }
];
