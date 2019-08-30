const initialState = {
    popoutPage: null
}

const popout = (state = initialState, action) => {
    const { type, payload } = action
    switch (type) {
    case 'POPOUT_OPEN':
        return { popoutPage: payload }
    case 'POPOUT_CLOSE':
        return { popoutPage: payload }
    default:
        return state
    }
}

export default popout
