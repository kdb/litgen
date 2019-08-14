const initialState = {
    bibliography: []
}

const bibliography = (state = initialState, action) => {
    const { type, payload } = action
    switch (type) {
      case 'SAVE_BIBLIOGRAPHY':
        return {
          ...state,
          bibliography: [...state.bibliography, payload]
        }
      default:
        return state
    }
  }
  
  export default bibliography