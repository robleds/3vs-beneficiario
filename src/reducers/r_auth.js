import {
  SIGNIN,
  SIGNOUT,
  ATTEMPT_CONNECTION,
  REGISTER_BENEFICIARIO,
  UNREGISTER_DEPENDENT,
  REGISTER_DEPENDENT,
  MEMBERSHIP_PAYMENT,
  UPDATE_ADDRESS,
  UPDATE_PHOTO
} from "../actions/types";

const initialState = {
  online: true,
  user: null,
  token: null,
  api: null,
  expiresOn: null,
  login: null,
  senha: null,
  idUsuario: null
};

export default (state = initialState, action) => {
  // Refresh do token.
  if (action.type.indexOf("/3vs/") !== -1) {
    var expiresOn = new Date(Date.now() + 7200000); // Duas horas.
  }

  switch (action.type) {
    case ATTEMPT_CONNECTION:
      return {
        ...state,
        online: action.online
      };
    case REGISTER_BENEFICIARIO:
      return {
        ...state,
        // isUserMadeByRegister: action.isUserMadeByRegister,
        login: action.login,
        idUsuario: action.idUsuario,
        senha: action.senha
      };
      case REGISTER_DEPENDENT:
        return {
          ...state,
          user: {
            ...state.user,
            dependentes: [
              ...state.user.dependentes,
              action.dependente,
            ]
          }
        };
    case UNREGISTER_DEPENDENT:
      return {
        ...state,
        user: {
          ...state.user,
          dependentes: state.user.dependentes.filter(d => d.id !== action.id)
        }
      };
    case SIGNIN:
      return {
        ...state,
        user: action.user,
        token: action.token,
        expiresOn
      };
    case SIGNOUT:
      return {
        ...state,
        user: null,
        token: null,
        api: null,
        expiresOn: null,
        login: null,
        senha: null,
        idUsuario: null
      };
    case MEMBERSHIP_PAYMENT: 
      return {
        ...state,
        user: {
          ...state.user,
          statusPagamento: 0
        }
      }
    case UPDATE_ADDRESS:
      return {
        ...state,
        user: {
          ...state.user,
          enderecoCadastrado: {
            ...action.address,
          }
        }
      }
    case UPDATE_PHOTO:
      return {
        ...state,
        user: {
          ...state.user,
          foto: action.photo,
        }
      }
    default:
      if (expiresOn) return { ...state, expiresOn };
      else return state;
  }
};
