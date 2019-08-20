const initialState = {}

const bibliography = (state = initialState, action) => {
    const { type, payload } = action
    switch (type) {
    case 'SAVE_CITATION':
        return {
            ...state,
            [payload.id]: payload
        }
    case 'REMOVE_CITATION':
        const newState = {...state}
        delete newState[payload]
        return newState
    case 'REMOVE_BIBLIOGRAPHY':
        state = initialState
        return state
    default:
        return state
    }
}

export default bibliography
