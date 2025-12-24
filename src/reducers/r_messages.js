import { SIGNIN, SIGNOUT } from '../actions/types';

const initialState = {
    subscription: true
}

export default (state = initialState, action) => {
    switch (action.type) {
    case SIGNIN:
        return action.messages
    case SIGNOUT:
        return initialState
    default:
        return state
    }
}
