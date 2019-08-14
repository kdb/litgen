import React from 'react'

import Button from '../components/Button'
import Page404 from './Page404'

import { saveBibliography } from '../store/actions/actionsBibliography'
import { connect } from 'react-redux'

import bibliographyTypes from '../types/bibliographyTypes'

const CreateType = ({ match, saveBibliography }) => {
    const urlType = match.params.type.toLowerCase()
    const typeSelected = bibliographyTypes[urlType]
    let bibliographyState = {}
    
    const handleBibliographyChange = (elementState) => {
        bibliographyState = {...bibliographyState, ...elementState}
    }

    const handleBibliographySave = () => {
        saveBibliography({
            id: `id-${Date.now()}`,
            type: match.params.type,
            data: bibliographyState
        })
    }

    if (!typeSelected) {
        return <Page404 />
    }

    return (
        <div className="create-container">
            <h1>Du har valgt: { typeSelected.title }</h1>
            {typeSelected.elements.map((Element, index) => (
                <Element key={index} onStateUpdate={handleBibliographyChange} />
            ))}
            <Button onClick={handleBibliographySave}> Gem </Button>
        </div>
    )
}

export default connect(null, { saveBibliography })(CreateType)
