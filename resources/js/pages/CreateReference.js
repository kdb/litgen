import React from 'react'

import Button from '../components/Button'
import Page404 from './Page404'

import { saveBibliography, editReference } from '../store/actions/actionsBibliography'
import { connect } from 'react-redux'

import bibliographyTypes from '../types/bibliographyTypes'
import uuidv4 from 'uuid/v4'

import { ElementType } from '../types/elementTypes'

const CreateReference = (props) => {
    const { match, saveBibliography, editReference, bibliography, history } = props
    const { type, id } = match.params
    
    const CREATE_MODE = Boolean(type)
    const EDIT_MODE = Boolean(id)

    let bibliographyState = {}
    let typeKey = type && type.toLowerCase()

    if (EDIT_MODE) {
        const bibliographySelected = bibliography[id]
        if (!bibliographySelected) {
            return <Page404 />
        }
        typeKey = bibliographySelected.type.toLowerCase()
        bibliographyState = bibliographySelected.data
    }

    const bibSelected = bibliographyTypes.find(bib => bib.urlSlug === type)
    if (CREATE_MODE && !bibSelected) {
        return <Page404 />
    }

    const handleBibliographyChange = (elementState) => {
        bibliographyState = {...bibliographyState, ...elementState}
    }

    const handleBibliographySave = () => {
        saveBibliography({
            id: uuidv4(),
            type: typeKey,
            data: bibliographyState
        })
        history.push('/')
    }

    const handleBibliographyEdit = () => {
        editReference({
            ...bibliography[id],
            data: bibliographyState
        })
        history.push('/')
    }

    const materialeType = bibliographyTypes
        .filter(({materialeType}) => materialeType === bibSelected.materialeType)

    return (
        <div className="create-container">
            <div className="create-banner">
                <div>
                    <div className="title">
                        <h2>Du har valgt: </h2>
                        <h3>{ bibSelected.title }</h3>
                    </div>
                    <h4>Alle felter med * SKAL udfyldes for at referencen vises korrekt! </h4>
                    <h3>Format<span>*</span></h3>
                    {
                        <ul>
                            {
                                materialeType.map(item => <li key={item.title}>{item.title}</li> )
                            }
                        </ul>
                    }
                </div>
            </div>
            <div className="create-element">
                {bibSelected.elements.map((element, index) => {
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

const mapStateToProps = ({ reducerBibliography }) => ({bibliography: reducerBibliography})
export default connect(mapStateToProps, { saveBibliography, editReference })(CreateReference)
