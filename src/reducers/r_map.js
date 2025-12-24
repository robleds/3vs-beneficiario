import { GEOCODE_ADDRESS, SIGNOUT } from '../actions/types'

const initialState = {
    address: null,
}

export default (state = initialState, action) => {
    switch (action.type) {
    case GEOCODE_ADDRESS:
        return {
            ...state,
            address: action.address,
        }
    case SIGNOUT:
        return initialState
    default:
        return state
    }
}
