
// Current storage version. Bump and add a migration to update.
export const version = 1

export const migrations = {
    // Migrate nodeOnlineType from SECTION_PUBLISHER__all_false to
    // SECTION_PUBLISHER__name__false.
    0: (previousState) => {
        const state = JSON.parse(JSON.stringify(previousState))

        state.reducerBibliography = Object.entries(state.reducerBibliography).reduce((acc, [key, value]) => {
            if (value.type === 'nodeOnlineType') {
                value.data.SECTION_PUBLISHER__name__false = {
                    FIELD_PUBLISHER_NAME: value.data.SECTION_PUBLISHER__all_false.FIELD_PUBLISHER_NAME
                }
                delete value.data.SECTION_PUBLISHER__all_false
            }
            return {
                ...acc,
                [key]: value
            }
        }, {})

        return state
    },
    1: (previousState) => {
        const state = JSON.parse(JSON.stringify(previousState))

        state.reducerBibliography = Object.entries(state.reducerBibliography).reduce((acc, [key, value]) => {
            if (value.type === 'websitePressRelease') {
                return acc
            }
            return {
                ...acc,
                [key]: value
            }
        }, {})
        return state
    }
}
