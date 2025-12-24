import { REGISTER_BENEFICIARIO } from "../actions/types";

const initialState = false
export default (state = initialState, action) => {
    switch (action.type) {
        case REGISTER_BENEFICIARIO:
            return action.isUserMadeByRegister
        default:
            return state
    }
}