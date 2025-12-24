import { API } from "@doctorweb/endpoints";
import { apex, endpoints } from "../setup/urls";
import {
  CLEAN_PROFESSIONALS,
  CANCEL_SCHEDULE,
  CLEAN_SCHEDULE,
  FETCH_SCHEDULE,
  GET_PROFESSIONALS,
  GET_SPECIALTIES,
  GET_NEIGHBORHOODS,
  GET_LABORATORIES,
  POST_RESERVATION,
  CANCEL_RESERVATION,
  GET_PROFESSIONAL,
  SELECT_PROFESSIONAL,
  POST_PAYMENT,
  VALIDATOR_POST_RESERVATION,
  GET_PROFESSIONALS_SOLICITANTE,
  CONFIRM_EXAM,
  GET_INSTITUTES,
  RESET_SCHEDULE,
  SEARCH_EXAMS
} from "./types";

import { toast } from "react-toastify";
import { withLoader, openSnackbar } from "./a_app";

export const cleanScheduleStore = () => dispatch => {
  dispatch({ type: CLEAN_SCHEDULE });
};

export const cleanProfessionals = () => dispatch => {
  dispatch({
    type: CLEAN_PROFESSIONALS
  });
};

export const searchExams = input => (dispatch, getState) => {
  const { token } = getState().auth;
  const server = new API(apex);

  return server
    .post(endpoints.apex.exams, { token, descricao: input })
    .then(data => {
      dispatch({
        type: SEARCH_EXAMS,
        exams: data
      });

      if (Array.isArray(data)) {
        return data.map(e => ({
          ...e,
          value: e.codProcedimento,
          label: e.descricao.charAt(0) + e.descricao.slice(1).toLowerCase()
        }));
      }
      return [];
    })
    .catch(err => console.log(err));
};

export const getSpecialties = () => (dispatch, getState) => {
  const { token } = getState().auth;
  const server = new API(apex);

  return server
    .post(endpoints.apex.specialties, { token })
    .then(data => {
      dispatch({
        type: GET_SPECIALTIES,
        specialties: data
      });
    })
    .catch(err => console.log(err));
};

export const getNeighborhoods = formValues => (dispatch, getState) => {
  const { token } = getState().auth;
  const server = new API(apex);

  const data = {
    token,
    tipoEvento: formValues.event,
    codEspecialidade: formValues.specialty,
    uf: "rj"
  };

  return server
    .post(endpoints.apex.neighborhoods, data)
    .then(data => {
      dispatch({
        type: GET_NEIGHBORHOODS,
        neighborhoods: data.bairros
      });
    })
    .catch(err => console.log(err));
};

export const getLaboratories = params => (dispatch, getState) => {
  const { token } = getState().auth;
  const server = new API(apex);

  const requiredParams = ["uf", "cidade", "dataInicial", "codProcedimento"];

  let valid = true;
  for (let i = 0; i < requiredParams.length; i++) {
    const param = requiredParams[i];
    if (params[param] === undefined || params[param] === null) {
      console.warn("Bad param: ", param);
      valid = false;
      break;
    }
  }

  if (valid) {
    return server
      .post(endpoints.apex.laboratories, { token, ...params })
      .then(data => {
        if ("codErro" in data) {
          console.error(data);
          throw new Error("Bad response in a_schedule:getLaboratories");
        }

        let result = [];
        data.profissionais.map((v, i) => {
          const itemConverted = {
            latitude: v.latitude,
            longitude: v.longitude,
            nome: v.nomeEstabelecimento,
            exame: "Endoscopia",
            preco: v.valor,
            id: v.idEstabelecimento,
            endereco: v.endereco,
            corpoClin: v.corpoClinico,
            codEndereco: v.codEndereco
          };
          result.push(itemConverted);
        });

        dispatch({
          type: GET_LABORATORIES,
          payload: result
        });

        return data.profissionais;
      })
      .catch(err => console.log(err));
  }
  return new Promise(resolve => resolve());
};

export const getInstitutes = params => (dispatch, getState) => {
  const { token } = getState().auth;
  const server = new API(apex);
  const data = {
    token,
    uf: "rj",
    cidade: "Rio de Janeiro",
    ...params
  };

  return server
    .post(endpoints.apex.institutes, data)
    .then(data => {
      if ("codErro" in data) {
        console.error(data);
        throw new Error("Bad response in a_schedule:getInstitutes");
      }

      dispatch({
        type: GET_INSTITUTES,
        institutes: data.estabelecimentos
      });

      return data.estabelecimentos;
    })
    .catch(err => console.log(err));
};

export const getProfessionals = params => (dispatch, getState) => {
  const { token } = getState().auth;
  const server = new API(apex);

  const requiredParams = [
    "codEstabelecimento",
    "codEndereco",
    "tipoEvento",
    "codEspecialidade",
    "dataInicial",
    "dataFinal"
  ];
  // codEndereco: 1;
  // codEspecialidade: "11";
  // codEstabelecimento: 10616;
  // crm: 428093;
  // dataFinal: "21/06/2019";
  // dataInicial: "22/05/2019";
  // nomeProfissional: "CIRURGIA GERAL- HELIO DE CASTRO FILHO";
  // tipoEvento: 1;
  // token: "nSFSTFhxXQMOOrQi";

  // TODO: Exporta isso para um componente próprio.
  let valid = true;
  for (let i = 0; i < requiredParams.length; i++) {
    const param = requiredParams[i];
    if (params[param] === undefined || params[param] === null) {
      console.warn("Bad param: ", param);
      valid = false;
      break;
    }
  }

  if (valid) {
    return server
      .post(endpoints.apex.professionals, { token, ...params })
      .then(async data => {
        if ("codErro" in data) {
          console.error(data);
          throw new Error("Bad response in a_schedule:getProfessionals");
        }

        const professionalsWithSchedule = await Promise.all(
          data.profissionais.map(async professional => {
            const sendProfessionalApi = {
              token,
              ...params,
              crm: professional.crm,
              nomeProfissional: professional.nomePesquisa
            };

            return server
              .post(endpoints.apex.getProfessionalSchedule, sendProfessionalApi)
              .then(data => {
                if ("codErro" in data) {
                  console.error(data);
                  throw new Error(
                    "Bad response in a_schedule:getProfessionalSchedule"
                  );
                }

                const { vagas, qtdTotalVagas } = data;

                const newProfessional = {
                  ...professional,
                  ...params,
                  vagas,
                  qtdTotalVagas
                };

                return newProfessional;
              });
          })
        );

        dispatch({
          type: GET_PROFESSIONALS,
          professionals: professionalsWithSchedule
        });

        return professionalsWithSchedule;
      })
      .catch(err => console.log(err));
  }
  return new Promise(resolve => resolve());
};

export const getSolicitante = params => (dispatch, getState) => {
  const { token } = getState().auth;
  const server = new API(apex);

  const parameters = { ...params };

  const requiredParams = ["nomeSolicitante"];

  let valid = true;
  for (let i = 0; i < requiredParams.length; i++) {
    const param = requiredParams[i];
    if (params[param] === undefined || params[param] === null) {
      console.warn("Bad param: ", param);
      valid = false;
      break;
    }
  }

  if (valid) {
    return server
      .post(endpoints.apex.solicitante, {
        token: token,
        nomeSolicitante: parameters.nomeSolicitante
      })
      .then(data => {
        if ("codErro" in data) {
          console.error(data);
          throw new Error("Bad response in a_schedule:getSolicitante");
        }

        let result = [];
        data.map((v, i) => {
          const itemConverted = {
            idSolicitante: v.idSolicitante,
            nomeSolicitante: v.nomeSolicitante
          };
          result.push(itemConverted);
        });

        dispatch({
          type: GET_PROFESSIONALS_SOLICITANTE,
          payload: result
        });

        return data;
      })
      .catch(err => console.log(err));
  }
  return new Promise(resolve => resolve());
};

export const confirmExam = params => (dispatch, getState) => {
  const { token } = getState().auth;
  const server = new API(apex);

  const parameters = {
    token,
    tipoEvento: 2,
    idBeneficiario: parseInt(params.patient.id),
    procedimentos: [
      {
        index: 0,
        qtdProcedimento: 1,
        codExame: params.procedimento.codEspecialidade,
        codTabelaProc: params.procedimento.codTabelaProc,
        codProcedimento: params.procedimento.codProcedimento,
        descricao: params.procedimento.descricao,
        vlrProcedimento: params.procedimento.valorProc,
        codEstabelecimento: params.codEstabelecimento,
        codEndereco: params.codEndereco
      }
    ]
  };

  console.log(parameters);

  let valid = true;
  if (valid) {
    return server
      .post(endpoints.apex.confirmExam, parameters)
      .then(data => {
        if ("codErro" in data && data.codErro != 0) {
          console.error(data);
          throw new Error("Bad response in a_schedule:confirmExam");
        }

        dispatch({
          type: CONFIRM_EXAM,
          payload: data.idPedido
        });

        return data;
      })
      .catch(err => console.log(err));
  }
  return new Promise(resolve => resolve());
};

const mockedProfessional = {
  codProfissional: "8180",
  possuiCorpoClinico: "1",
  nomeProfissional: "CLINICA COLDOCTOR S",
  conselhoProfissional: "",
  codEndereco: "2",
  endereco: "AVENIDA DAS AMERICAS BL, 9 500 231",
  cep: "22640-100",
  ordemChegada: "",
  latitude: "-22.9996019",
  longitude: "-43.3964120",
  corpoClinico: [
    {
      codProfissional: "1",
      cpfProfissional: "",
      nomeProfissional: "Clinica Coldoctor'S Ltda",
      conselhoProfissional: "CRM-RJ 5201067303",
      vagas: [
        {
          dataDisponivel: "05/07/2018",
          valor: "70.00",
          horarios: [
            "08:10",
            "08:20",
            "08:30",
            "08:40",
            "08:50",
            "09:00",
            "09:10",
            "09:20",
            "09:30",
            "09:40",
            "09:50",
            "10:00",
            "10:10",
            "10:20",
            "10:30",
            "10:40",
            "10:50",
            "11:00",
            "11:10",
            "11:20",
            "11:30",
            "11:40",
            "11:50",
            "12:00",
            "12:10",
            "12:20",
            "12:30",
            "12:40",
            "12:50",
            "13:00",
            "13:10",
            "13:20",
            "13:30",
            "13:40",
            "13:50",
            "14:00",
            "14:10",
            "14:20",
            "14:30",
            "14:40",
            "14:50",
            "15:00",
            "15:10",
            "15:20",
            "15:30",
            "15:40",
            "15:50",
            "16:00",
            "16:10",
            "16:20",
            "16:30",
            "16:40",
            "16:50",
            "17:00",
            "17:10",
            "17:20",
            "17:30",
            "17:40",
            "17:50",
            "18:00",
            "18:10",
            "18:20",
            "18:30",
            "18:40",
            "18:50"
          ],
          qtdVagas: "65"
        },
        {
          dataDisponivel: "06/07/2018",
          valor: "70.00",
          horarios: [
            "08:00",
            "08:10",
            "08:20",
            "08:30",
            "08:40",
            "08:50",
            "09:00",
            "09:10",
            "09:20",
            "09:30",
            "09:40",
            "09:50",
            "10:00",
            "10:10",
            "10:20",
            "10:30",
            "10:40",
            "10:50",
            "11:00",
            "11:10",
            "11:20",
            "11:30",
            "11:40",
            "11:50",
            "12:00",
            "12:10",
            "12:20",
            "12:30",
            "12:40",
            "12:50",
            "13:00",
            "13:10",
            "13:20",
            "13:30",
            "13:40",
            "13:50",
            "14:00",
            "14:10",
            "14:20",
            "14:30",
            "14:40",
            "14:50",
            "15:00",
            "15:10",
            "15:20",
            "15:30",
            "15:40",
            "15:50",
            "16:00",
            "16:10",
            "16:20",
            "16:30",
            "16:40",
            "16:50",
            "17:00",
            "17:10",
            "17:20",
            "17:30",
            "17:40",
            "17:50",
            "18:00",
            "18:10",
            "18:20",
            "18:30",
            "18:40",
            "18:50"
          ],
          qtdVagas: "66"
        }
      ],
      qtdTotalVagas: "131"
    }
  ],
  qtdTotalVagas: "131"
};

export const getProfessional = ({ professional, ...params }) => (
  dispatch,
  getState
) => {
  const { token } = getState().auth;
  const server = new API(apex);
  const data = {
    token,
    ...params
  };

  return server
    .post(endpoints.apex.getProfessionalSchedule, data)
    .then(data => {
      if ("codErro" in data) {
        console.error(data);
        throw new Error("Bad response in a_schedule:getProfessionalSchedule");
      }

      const { vagas, qtdTotalVagas } = data;

      const newProfessional = {
        ...professional,
        ...params,
        vagas,
        qtdTotalVagas
      };

      dispatch({
        type: SELECT_PROFESSIONAL,
        professional: newProfessional
      });

      return data;
    })
    .catch(err => {
      console.error(err);
      console.warn("Using mocked data for a_schedule:getProfessionalSchedule");

      dispatch({
        type: SELECT_PROFESSIONAL,
        professional: mockedProfessional
      });

      return mockedProfessional;
    });
};

export const cancelSchedule = id => (dispatch, getState) => {
  const server = new API(apex);

  return server
    .post(endpoints.apex.cancelSchedule, {
      token: getState().auth.token,
      idAgendamento: id,
      tipoCancelamento: 1
    })
    .then(data => {
      if ("codErro" in data && data.codErro == 0) {
        dispatch({
          type: CANCEL_SCHEDULE
          // payload: data,
        });
      } else {
        // Joga o erro para o handler a baixo.
        const error = "Agenda não cancelada em resposta do WebService 3VS.";
        console.warn(error);
        // throw new Error(error)

        if ("msgErro" in data) console.error(data.msgErro);
      }
    })
    .catch(error => {});
};

export const fetchSchedule = () => (dispatch, getState) => {
  const server = new API(apex);
  const { auth } = getState();
  return server
    .post(endpoints.apex.getSchedule, {
      token: auth.token,
      idBeneficiario: auth.user.id,
      checaGrupoFamiliar: 1
    })
    .then(data => {
      if ("datasAgendadas" in data) {
        dispatch({
          type: FETCH_SCHEDULE,
          payload: data.datasAgendadas
        });
      } else {
        // Joga o erro para o handler a baixo.
        const error = "Agenda não encontrada em resposta do WebService 3VS.";
        console.warn(error);
        // throw new Error(error)

        if ("msgErro" in data) console.error(data.msgErro);
      }
    })
    .catch(error => {
      console.log("schedule_error", error);
    });
};

export const postReservation = (params, exclude = false) => (
  dispatch,
  getState
) => {
  return withLoader(async () => {
    const { token } = getState().auth;
    const server = new API(apex);

    return server
      .post(endpoints.apex.reservations, { token, ...params })
      .then(data => {
        const { idAgendamento, vlrAgendamento } = data;
        dispatch({
          type: POST_RESERVATION,
          payload: {
            id: idAgendamento
          }
        });
        return {
          reservationId: idAgendamento,
          scheduleValue: vlrAgendamento
        };
      })
      .catch(err => console.log(err));
  }, dispatch);
};

export const cancelReservation = idAgendamento => (dispatch, getState) => {
  const { token } = getState().auth;
  const server = new API(apex);

  return server
    .post(endpoints.apex.cancelReservation, { token, idAgendamento })
    .then(data => {
      const { idAgendamento } = data;
      dispatch({
        type: CANCEL_RESERVATION,
        payload: {
          id: idAgendamento
        }
      });
    })
    .catch(err => console.log(err));
};

export const confirmPaymentSchedule = params => (dispatch, getState) => {
  const { token } = getState().auth;
  const server = new API(apex);

  // {
  //     "token":"IidRAOyvPknjKxIx",
  //     "idAgendamento": 1973,
  //     "tipoPagamento": 1,
  //     "idBeneficiario": 2,
  //     "valorCobrado":70,
  //     "cartao": {
  //         "nomeCartao":"FULANA DA SILVA",
  //         "numeroCartao":"012121212121",
  //         "mesValidade":11,
  //         "anoValidade":2022,
  //         "codigoSeguranca":"256",
  //         "renovacaoAutomatica":0
  //     },
  //     "geraErro":0
  // }

  console.log(
    "confirmPaymentSchedule >>",
    JSON.stringify({ token, ...params })
  );

  return server
    .post(endpoints.apex.payment, { token, ...params })
    .then(data => {
      // TODO: Criar Reducer
      dispatch({
        type: POST_PAYMENT
      });
      dispatch({
        type: CLEAN_SCHEDULE
      });
      dispatch(openSnackbar("Pagamento realizado com sucesso!"));
      return data;
    })
    .catch(err => console.log(err));
};
