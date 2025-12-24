import { SIGNIN, SIGNOUT } from '../actions/types';

const initialState = []

export default (state = initialState, action) => {
    switch (action.type) {
    case SIGNIN:
        return action.modules
    case SIGNOUT:
        return initialState
    default:
        return state
    }
}
