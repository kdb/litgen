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
    console.log("popoutClose");
    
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
