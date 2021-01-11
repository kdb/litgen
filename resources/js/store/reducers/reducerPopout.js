const initialState = {
    popoutOpen: false,
    popoutData: { title: "", data: [] },
    cookieAccepted: null,
    surveyShowed: false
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
    case 'COOKIE_REJECTED':
        return { ...state, cookieAccepted: false }
    case 'COOKIE_RESET':
        return { ...state, cookieAccepted: null }
    case 'SURVEY_SHOWED':
        return { ...state, surveyShowed: payload }
    default:
        return state
    }
}

export default popout
