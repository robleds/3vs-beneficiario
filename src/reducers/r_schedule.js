import { FETCH_SCHEDULE, CANCEL_SCHEDULE, RESET_SCHEDULE, RESERVE_SCHEDULE, VALIDATOR_POST_RESERVATION, SIGNOUT,CONFIRM_EXAM, CLEAN_SCHEDULE } from '../actions/types'

const initialState = {
    id: null,
    object: null,
    cancelled: false,
    error: {}
}

export default (state = initialState, action) => {
    switch (action.type) {
        case CONFIRM_EXAM:
            return {
                ...state,
                id: action.payload.id,
            }
        case RESERVE_SCHEDULE:
            return {
                ...state,
                id: action.payload.id,
            }
        case FETCH_SCHEDULE:
            return {
                ...state,
                object: action.payload,
            }
        case CANCEL_SCHEDULE:
            return {
                ...state,
                cancelled: true,
            }
        case RESET_SCHEDULE:
        case CLEAN_SCHEDULE:
            return initialState
        case SIGNOUT:
            return initialState
        case VALIDATOR_POST_RESERVATION:
            return {
                ...state,
                error: action.error
            }
        default:
            return state
        }
}