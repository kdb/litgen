export function popoutOpen (page) {
    return {
        type: "SIDEBAR_POPOUT_OPEN",
        payload: {
            popoutOpen: true,
            popoutData: page
        }
    }
}

export function popoutClose () {
    return {
        type: "SIDEBAR_POPOUT_CLOSE",
        payload: {
            popoutOpen: false
        }
    }
}

export function acceptCookies () {
    return {
        type: "COOKIE_ACCEPTED",
        payload: null
    }
}

export function rejectCookies () {
    return {
        type: "COOKIE_REJECTED",
        payload: null
    }
}

export function resetCookies () {
    return {
        type: "COOKIE_RESET",
        payload: null
    }
}

export function setSurveyStatus (value) {
    return {
        type: "SURVEY_SHOWED",
        payload: value
    }
}
