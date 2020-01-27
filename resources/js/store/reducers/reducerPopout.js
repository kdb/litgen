const initialState = {
    popoutOpen: false,
    popoutData: { title: "", data: [] },
    cookieAccepted: false
}

const popout = (state = initialState, action) => {
    const { type, payload } = action
    
    switch (type) {
    case 'SIDEBAR_POPOUT_OPEN':
        document.body.classList.add("lock-bodyscroll");
        return { ...state, ...payload }
    case 'SIDEBAR_POPOUT_CLOSE':
        document.body.classList.remove("lock-bodyscroll");
        return { ...state, ...payload }
    case 'COOKIE_ACCEPTED':
        return { ...state, cookieAccepted: true }
    default:
        return state
    }
}

export default popout
