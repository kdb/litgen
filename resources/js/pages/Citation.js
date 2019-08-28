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

import { validateCitations } from '../util/validation'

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
        const { type, materialTitle, formatTitle } = citationType
        saveCitation({
            id: uuidv4(),
            type,
            materialTitle,
            formatTitle,
            data: citationState,
            validation: validateCitations(citationState, citationType)
        })
        history.push('/')
    }

    const handleCitationEdit = () => {
        saveCitation({
            ...bibliography[id],
            data: citationState,
            validation: validateCitations(citationState, citationType)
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
