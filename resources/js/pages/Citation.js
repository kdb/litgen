import React, { useEffect } from 'react'

import Button from '../components/Button'
import Page404 from './Page404'

import { saveCitation } from '../store/actions/actionsCitation'
import { connect } from 'react-redux'

import citationTypes from '../types/citationTypes'
import uuidv4 from 'uuid/v4'

import { Sections } from '../types/sectionsTypes'

import Banner from '../layout/Banner'
import { COMPONENT_TYPES } from '../types/inputTypes'

export const Citation = (props) => {
    const { match, saveCitation, bibliography, history } = props
    const { type, id } = match.params

    const CREATE_MODE = Boolean(type)
    const EDIT_MODE = Boolean(id)

    let citationState = {}
    let citationType = null

    if (CREATE_MODE) {
        citationType = citationTypes.find(bib => bib.urlSlug === type)
    }

    if (EDIT_MODE) {
        if (!bibliography[id]) {
            return <Page404 />
        }

        citationType = citationTypes.find(({type}) => type === bibliography[id].type)
        citationState = bibliography[id].data
    }

    if (!citationType) {
        return <Page404 />
    }

    const handleCitationChange = (elementState) => {
        citationState = {...citationState, ...elementState}
    }

    const handleCitationSave = () => {
        saveCitation({
            id: uuidv4(),
            type: citationType.type,
            data: citationState,
        })
        history.push('/')
    }

    const handleCitationEdit = () => {
        // HOW TO UPDATE STATE ??

        function updateSection (section, value) {
            return section
        }

        citationType.sections.forEach(section => {
            console.log("-------------");
            // Validation depends on componentType and their structure
            switch(section.componentType.name) {
                case COMPONENT_TYPES.INPUT_FIELD.name:
                        if (section.fields
                            .filter(section => section.required)
                            .every(field => citationState[section.keyName] && citationState[section.keyName][field.keyName])) {
                            section.validated = true
                            return true
                        }
                        section.validated = false
                        return false

                case COMPONENT_TYPES.INPUT_LIST.name:
                    const citationStateCheckboxes = citationState[section.keyName]["checkboxes"]
                    const citationStateInputrows = citationState[section.keyName]["inputrows"]
                    // C1: Section is not required
                    if (section.fields.every(field => field.required === false)) {
                        section.validated = true
                        return true
                    }

                    // C2: If any checkboxes are checked besides "FIELD_AUTHOR_ALIAS", we can return
                    if ( Object.values(citationStateCheckboxes)) {
                        if (Object.entries(citationStateCheckboxes)
                        .filter(([checkboxKey, checkboxValue]) => checkboxKey !== "FIELD_AUTHOR_ALIAS")
                        .some(([checkboxKey, checkboxValue]) => checkboxValue)) {
                            section.validated = true
                            return true
                        }
                    }

                    // C3: Alias is checked and filled out
                    if (citationStateCheckboxes.FIELD_AUTHOR_ALIAS) {
                        if (Boolean(Object.values(citationStateInputrows[0])[1])) {
                            section.validated = true
                            return true
                        }
                    }

                    // C4: Check all required input fields are filled
                    if (citationStateInputrows.length) {
                        if ( section.fields
                            .filter(section => section.required)
                            .every(section => Boolean(citationStateInputrows[0][section.field.keyName])) ) {
                                section.validated = true
                                return true
                            }
                    }

                    // Failed all validation checks
                    section.validated = false
                    return false

                case COMPONENT_TYPES.INPUT_TOGGLE_FIELD.name:
                        if (section.fields[0].required) {
                            const citationStateSection = citationState[section.keyName]
                            return Boolean(citationStateSection[citationStateSection.currentKeyName])
                        }
                        section.validated = false
                        return false;

                case COMPONENT_TYPES.INPUT_DROPDOWN.name:
                        // console.log("INPUT_DROPDOWN", section);
                        if (citationState[section.keyName] && section.fields.items.includes(citationState[section.keyName].itemSelected)) {
                            section.validated = true
                            return
                        }
                        section.validated = false
                        return
                default:
                    console.log(`Couldn't validate section because componentType ${section.componentType.name} doesn't exist`);
                    section.validated = false
                    return false
            }
        })


        console.log("RESULT");
        console.log(citationType.sections);

        saveCitation({
            ...bibliography[id],
            data: citationState
        })
        history.push('/')
    }

    useEffect(() => { window.scrollTo(0,0) })

    const materialType = citationTypes
          .filter(({materialType}) => materialType === citationType.materialType)

    return (
        <div className="citation-container">
            <div className="citation-banner">
                <Banner
                    citationType={citationType}
                    materialType={materialType}
                    match={match}
                    history={history}
                />
            </div>
            <div className="citation-element">
                <Sections
                    onStateUpdate={handleCitationChange}
                    citationType={citationType}
                    initialCitationState={citationState}
                />
            </div>
            <div className="citation-cta">
                {<Button onClick={CREATE_MODE ? handleCitationSave : handleCitationEdit}> Gem </Button>}
            </div>
        </div>
    )
}

const mapStateToProps = ({ reducerBibliography }) => ({bibliography: reducerBibliography})
export default connect(mapStateToProps, { saveCitation })(Citation)
