export function popoutOpen (page) {
    return {
        type: "SIDEBAR_POPOUT_OPEN",
        payload: page
    }
}

export function popoutClose () {
    return {
        type: "SIDEBAR_POPOUT_CLOSE",
        payload: null
    }
}

export function acceptCookies () {
    return {
        type: "COOKIE_ACCEPTED",
        payload: null
    }
}
