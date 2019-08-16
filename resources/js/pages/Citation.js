import React from 'react'

import Button from '../components/Button'
import Page404 from './Page404'

import { saveCitation } from '../store/actions/actionsCitation'
import { connect } from 'react-redux'

import bibliographyTypes from '../types/bibliographyTypes'
import uuidv4 from 'uuid/v4'

import { ElementType } from '../types/elementTypes'

import Banner from '../layout/Banner'

const Citation = (props) => {
    const { match, saveCitation, storedBibliography, history } = props
    const { type, id } = match.params
    
    const CREATE_MODE = Boolean(type)
    const EDIT_MODE = Boolean(id)

    let citationState = {}
    let citationType = null

    if (CREATE_MODE) {
        citationType = bibliographyTypes.find(bib => bib.urlSlug === type)
    }

    if (EDIT_MODE) {
        if (!storedBibliography[id]) {
            return <Page404 />
        }

        citationType = bibliographyTypes.find(({type}) => type === storedBibliography[id].type)
        citationState = storedBibliography[id].data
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
        saveCitation({
            ...storedBibliography[id],
            data: citationState
        })
        history.push('/')
    }

    const materialeType = bibliographyTypes
          .filter(({materialeType}) => materialeType === citationType.materialeType)

    return (
        <div className="create-container">
            <div className="create-banner">
                <Banner 
                    citationType={citationType}
                    materialeType={materialeType}
                />
            </div>
            <div className="create-element">
                {citationType.elements.map((element, index) => {
                    return <ElementType
                               key={index}
                               onStateUpdate={handleCitationChange}
                               initialCitationState={citationState}
                               elementTypeData={element}
                           />
                })}
            </div>
            <div className="create-cta">
                {<Button onClick={CREATE_MODE ? handleCitationSave : handleCitationEdit}> Gem </Button>}
            </div>
        </div>
    )
}

const mapStateToProps = ({ reducerBibliography }) => ({bibliography: reducerBibliography})
export default connect(mapStateToProps, { saveCitation })(Citation)
