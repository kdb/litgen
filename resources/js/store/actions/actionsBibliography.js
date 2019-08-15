export function saveBibliography (data) {
    return {
      type: "SAVE_BIBLIOGRAPHY",
      payload: data
    }
}

export function removeReference (id) {
  return {
    type: "REMOVE_REFERENCE",
    payload: id
  }
}


export function editReference (data) {
  return {
    type: "EDIT_REFERENCE",
    payload: data
  }
}


