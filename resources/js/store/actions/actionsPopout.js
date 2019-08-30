export function popoutOpen (page) {
    return {
        type: "POPOUT_OPEN",
        payload: page
    }
}


export function popoutClose () {
    return {
        type: "POPOUT_OPEN",
        payload: null
    }
}
