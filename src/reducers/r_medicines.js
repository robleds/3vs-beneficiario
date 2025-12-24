import { FARMACIAS_VIDALINK, INDEX_SELECTED } from "../actions/types";

const initialState = {
    itens: [],
    selected: 0,
}

export default (state = initialState, action) => {
    switch (action.type) {
        case FARMACIAS_VIDALINK:
            return {
                ...state,
                itens: action.payload
            }
        case INDEX_SELECTED:
            return {
                ...state,
                selected: action.payload
            }
        default:
            return state
    }
}