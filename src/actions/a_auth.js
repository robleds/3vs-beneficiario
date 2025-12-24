import { API } from "@doctorweb/endpoints";
import { apex, endpoints } from "../setup/urls";
import {
  ATTEMPT_CONNECTION,
  SIGNOUT,
  SIGNIN,
  REGISTER_BENEFICIARIO,
  UNREGISTER_DEPENDENT,
  REGISTER_DEPENDENT,
  MEMBERSHIP_PAYMENT,
  UPDATE_ADDRESS,
  UPDATE_PHOTO
} from "./types";
import { withLoader, openSnackbar, openSnackbarError } from "./a_app";
// import auth from '../fixtures/auth.json'

export const attemptConnection = () => dispatch => {
  const server = new API(apex);

  return server
    .post(endpoints.apex.auth)
    .then(message => {
      dispatch({
        type: ATTEMPT_CONNECTION,
        online: "msgErro" in message // mocked
      });
    })
    .catch(error => {
      dispatch({
        type: ATTEMPT_CONNECTION,
        online: false
      });
    });
};

export const register = params => dispatch => {
  let error_msg = "";
  const server = new API(apex);
  return server
    .post(endpoints.apex.registerBeneficiario, params)
    .then(data => {
      if ("codErro" in data && data.codErro === 0) {
        dispatch({
          type: REGISTER_BENEFICIARIO,
          login: params.login,
          senha: params.senha,
          idUsuario: data.idUsuario,
          isUserMadeByRegister: true
        });
      } else {
        let message = data.codErro;
        throw new Error(message);
      }
    })
    .catch(error => {
      throw new Error(error);
    });
};

export const registerDependent = params => dispatch => {
  const server = new API(apex);
  return server
    .post(endpoints.apex.registerBeneficiario, params)
    .then(data => {
      if ("codErro" in data && data.codErro === 0) {
        dispatch({
          type: REGISTER_DEPENDENT,
          dependente: {
            id: data.dadosBeneficiario.id,
            status: data.dadosBeneficiario.status,
            rg: data.dadosBeneficiario.rg,
            cpf: data.dadosBeneficiario.cpf,
            nome: data.dadosBeneficiario.nome,
            sexo: data.dadosBeneficiario.sexo,
            dataNascimento: data.dadosBeneficiario.dataNascimento
          }
        });

        dispatch(openSnackbar("Dependente registrado com sucesso!"));
      } else {
        let message = data.codErro;
        throw new Error(message);
      }
    })
    .catch(error => {
      dispatch(openSnackbarError());
      throw new Error(error);
    });
};

export const unregisterDependent = (id, onClose) => async (
  dispatch,
  getState
) =>
  withLoader(async () => {
    const { token } = getState().auth;
    const server = new API(apex);
    const data = {
      idBeneficiario: id,
      token
    };
    return server
      .post(endpoints.apex.unregisterBeneficiario, data)
      .then(data => {
        if ("codErro" in data && data.codErro === 0) {
          dispatch({
            type: UNREGISTER_DEPENDENT,
            id
          });
        } else {
          let message = data.codErro;
          throw new Error(message);
        }

        onClose();
        dispatch(openSnackbar("Registro cancelado com sucesso!"));
      })
      .catch(error => {
        dispatch(openSnackbarError());
      });
  }, dispatch);

  
export const signIn = (username, password, isNotAuthenticated = false) => dispatch => {
  // Força signout antes de signin novamente.
  dispatch(signOut());
  const server = new API(apex);

  return server
    .post(endpoints.apex.auth, { usuario: username, senha: password })
    .then(data => {
      if (
        "token" in data &&
        // "modulosAcesso" in data &&
        "mensagensAcesso" in data
      ) {
        server.auth = data.token;

        if (isNotAuthenticated) return data.token;

        dispatch({
          type: SIGNIN,
          user: {
            ...data.titular,
            dependentes: data.titular.dependentes.filter(d => d.status === 0)
          },
          // profile: data.beneficiarios, // era suposto os dados virem em obj separados
          token: data.token,
          modules: [],
          messages: { subscription: false } //data.mensagensAcesso, MOCKED
        });
      } else {
        // Joga o erro para o handler a baixo.
        const error = "Objeto não encontrado em resposta do WebService 3VS.";
        console.warn(error);
        throw new Error(error);
      }
    })
    .catch(error => {
      // Avisa o usuário que login não eu certo.
    });
};

export const signOut = () => dispatch => {
  dispatch({
    type: SIGNOUT
  });
};

export const membershipPayment = formValues => (dispatch, getState) => {
  const server = new API(apex);

  const { token, user } = getState().auth;
  const {
    nomeCartao,
    numeroCartao,
    mesValidade,
    anoValidade,
    codigoSeguranca
  } = formValues;

  const data = {
    token,
    tipoPagamento: 1,
    idBeneficiario: user.id,
    vlrPlano: user.vlrPlano,
    cartao: {
      nomeCartao,
      numeroCartao,
      mesValidade,
      anoValidade,
      codigoSeguranca
    }
  };
  return server
    .post(endpoints.apex.membershipPayment, data)
    .then(data => {
      if (data.codErro) throw new Error(data.msgErro);
      dispatch({
        type: MEMBERSHIP_PAYMENT
      });
      dispatch(openSnackbar("Pagamento realizado com sucesso!"));
      return data;
    })
    .catch(error => {
      throw new Error(error);
    });
};

export const updateAddress = formValues => (dispatch, getState) => {
  const server = new API(apex);

  const { token, user } = getState().auth;

  const {
    cep,
    city,
    state,
    neighborhood,
    street,
    number,
    complement,
    reference
  } = formValues;

  const data = {
    token,
    idBeneficiario: user.id,
    dadosEndereco: {
      tipoEndereco: 1,
      cep: cep,
      cidade: city,
      uf: state,
      bairro: neighborhood,
      endereco: street,
      numero: number,
      complemento: complement,
      referencia: reference
    }
  };
  return server
    .post(endpoints.apex.updateAddress, data)
    .then(resp => {
      if (resp.codErro) throw new Error(resp.msgErro);
      dispatch({
        type: UPDATE_ADDRESS,
        address: data.dadosEndereco
      });
    })
    .catch(error => {
      dispatch(openSnackbarError(error.message));
      throw new Error(error);
    });
};

export const updatePhoto = photo => (dispatch, getState) => {
  withLoader(async () => {
    const { token, user } = getState().auth;

    const formData = new FormData();
    formData.append("token", token);
    formData.append("idBeneficiario", user.id);
    formData.append("", photo);

    return fetch(apex + endpoints.apex.updatePhoto, {
      method: "POST",
      body: formData
    })
      .then(resp => resp.json())
      .then(data => {
        if (data.codErro) throw new Error(data.msgErro);
        dispatch({
          type: UPDATE_PHOTO,
          photo: data.url
        });
      })
      .catch(error => {
        dispatch(openSnackbarError(error.message));
        throw new Error(error);
      });
  }, dispatch);
};
