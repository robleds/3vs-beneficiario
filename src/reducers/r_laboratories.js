import { GET_LABORATORIES, SIGNOUT, CLEAN_SCHEDULE } from "../actions/types";

const initialState = []
export default (state = initialState, action) => {
    switch (action.type) {
    case GET_LABORATORIES:
        return action.payload
    case CLEAN_SCHEDULE:
    case SIGNOUT:
        return initialState
    default:
        return state
    }
}
