const initialState = {
    sidebarPopout: null,
    cookieAccepted: false
}

const popout = (state = initialState, action) => {
    const { type, payload } = action
    switch (type) {
    case 'SIDEBAR_POPOUT_OPEN':
        document.body.classList.add("lock-bodyscroll");
        return { ...state, sidebarPopout: payload }
    case 'SIDEBAR_POPOUT_CLOSE':
        document.body.classList.remove("lock-bodyscroll");
        return { ...state, sidebarPopout: payload }
    case 'COOKIE_ACCEPTED':
        return { ...state, cookieAccepted: true }
    default:
        return state
    }
}

export default popout
