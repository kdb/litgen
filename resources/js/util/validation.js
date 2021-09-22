import { COMPONENT_TYPES } from '../types/inputTypes'

export function validateCitations (citationState, citationType) {
    const citationValidation = citationType.sections.every(section => validateSection(section, citationState))
    return citationValidation
}


// Validation depends on componentType and their structure
export function validateSection (section, citationState) {
    switch(section.componentType.name) {
        case COMPONENT_TYPES.INPUT_FIELD.name:
                if (section.fields
                    .filter(section => section.required)
                    .every(fieldItem => citationState[section.keyName] && citationState[section.keyName][fieldItem.field.keyName])) {
                    return true
                }
                return false

        case COMPONENT_TYPES.INPUT_LIST.name:
            const citationStateCheckboxes = citationState[section.keyName]["checkboxes"]
            const citationStateInputrows = citationState[section.keyName]["inputrows"]
            // C1: Section is not required
            if (section.fields.every(field => field.required === false)) {
                return true
            }

            // C2: If any checkboxes are checked besides "FIELD_AUTHOR_ALIAS", we can return
            if ( Object.values(citationStateCheckboxes)) {
                if (Object.entries(citationStateCheckboxes)
                .filter(([checkboxKey, checkboxValue]) => checkboxKey !== "FIELD_AUTHOR_ALIAS")
                .some(([checkboxKey, checkboxValue]) => checkboxValue)) {
                    return true
                }
            }

            // C3: Alias is checked and filled out
            if (citationStateCheckboxes.FIELD_AUTHOR_ALIAS) {
                if (Boolean(Object.values(citationStateInputrows[0])[1])) {
                    return true
                }
            }

            // C4: Check all required input fields are filled
            if (citationStateInputrows.length) {
                if ( section.fields
                    .filter(section => section.required)
                    .every(section => Boolean(citationStateInputrows[0][section.field.keyName])) ) {
                        return true
                    }
            }

            // C5: Failed all validation checks
            return false

        case COMPONENT_TYPES.INPUT_TOGGLE_FIELD.name:
                return section.fields.every(field => {
                    if (!field.required) return true
                    const citationStateSection = citationState[section.keyName]
                    return Boolean(citationStateSection[citationStateSection.currentKeyName])
                })

        case COMPONENT_TYPES.INPUT_DROPDOWN.name:
                const selectedDropdownItem = citationState[section.keyName]
                if (selectedDropdownItem && section.fields.items.includes(selectedDropdownItem.value)) {
                    section.validated = true
                    return true
                }
                return false

    case COMPONENT_TYPES.INPUT_FIELD_CHECKBOX.name:
        // This is hardcoded for our one use case at the moment.
        const { fields, checkboxes } = citationState[section.keyName]

        const input = fields.FIELD_PUBLISHER_NAME
        const isChecked = checkboxes.FIELD_AUTHOR_AND_PUBLISHER

        if (isChecked || input.length > 0) return true

        return false
    default:
        console.warn(`Couldn't validate section because componentType ${section.componentType.name} doesn't exist`);
        return false
    }
}
