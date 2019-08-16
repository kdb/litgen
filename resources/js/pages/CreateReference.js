import React from 'react'

import Button from '../components/Button'
import Page404 from './Page404'

import { saveBibliography, editReference } from '../store/actions/actionsBibliography'
import { connect } from 'react-redux'

import bibliographyTypes from '../types/bibliographyTypes'
import uuidv4 from 'uuid/v4'

import { ElementType } from '../types/elementTypes'

import Banner from '../layout/Banner'

const CreateReference = (props) => {
    const { match, saveBibliography, editReference, bibliographySaved, history } = props
    const { type, id } = match.params
    
    const CREATE_MODE = Boolean(type)
    const EDIT_MODE = Boolean(id)

    let bibliographyState = {}
    let bibliographySelected = null

    if (CREATE_MODE) {
        bibliographySelected = bibliographyTypes.find(bib => bib.urlSlug === type)
    }

    if (EDIT_MODE) {
        if (!bibliographySaved[id]) {
            return <Page404 />
        }

        bibliographySelected = bibliographyTypes.find(({type}) => type === bibliographySaved[id].type)
        bibliographyState = bibliographySaved[id].data
    }

    if (!bibliographySelected) {
        return <Page404 />
    }

    const handleBibliographyChange = (elementState) => {
        bibliographyState = {...bibliographyState, ...elementState}
    }

    const handleBibliographySave = () => {
        saveBibliography({
            id: uuidv4(),
            type: bibliographySelected.type,
            data: bibliographyState,
        })
        history.push('/')
    }

    const handleBibliographyEdit = () => {
        editReference({
            ...bibliographySaved[id],
            data: bibliographyState
        })
        history.push('/')
    }

    const materialeType = bibliographyTypes
        .filter(({materialeType}) => materialeType === bibliographySelected.materialeType)

    return (
        <div className="create-container">
            <div className="create-banner">
                <Banner 
                    bibliographySelected={bibliographySelected}
                    materialeType={materialeType}
                />
            </div>
            <div className="create-element">
                {bibliographySelected.elements.map((element, index) => {
                    return <ElementType
                        key={index} 
                        onStateUpdate={handleBibliographyChange}
                        initialBibliographyState={bibliographyState}
                        elementTypeData={element}
                    />
                })}
            </div>
            <div className="create-cta">
                {<Button onClick={CREATE_MODE ? handleBibliographySave : handleBibliographyEdit}> Gem </Button>}
            </div>
        </div>
    )
}

const mapStateToProps = ({ reducerBibliography }) => ({bibliographySaved: reducerBibliography})
export default connect(mapStateToProps, { saveBibliography, editReference })(CreateReference)
