export function saveCitation (data) {
    return {
        type: "SAVE_CITATION",
        payload: data
    }
}

export function removeCitation (id) {
    return {
        type: "REMOVE_CITATION",
        payload: id
    }
}

export function removeBibliography (id) {
    return {
        type: "REMOVE_BIBLIOGRAPHY"
    }
}