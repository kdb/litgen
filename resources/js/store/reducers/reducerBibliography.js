const initialState = {}

const bibliography = (state = initialState, action) => {
    const { type, payload } = action
    switch (type) {
      case 'SAVE_BIBLIOGRAPHY':
        console.log(payload);
        
        return {
          ...state,
          [payload.id]: payload
        }
      default:
        return state
    }
  }
  
  export default bibliography