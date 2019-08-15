const initialState = {}

const bibliography = (state = initialState, action) => {
    const { type, payload } = action
    switch (type) {
      case 'SAVE_BIBLIOGRAPHY':
        return {
          ...state,
          [payload.id]: payload
        }
      case 'REMOVE_REFERENCE':
          const newState = {...state}
          delete newState[payload]
          return newState
      default:
        return state
    }
  }
  
  export default bibliography