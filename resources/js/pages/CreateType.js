import React from 'react'

import Button from '../components/Button'
import Page404 from './Page404'

import { saveBibliography } from '../store/actions/actionsBibliography'
import { connect } from 'react-redux'

import bibliographyTypes from '../types/bibliographyTypes'
import uuidv4 from 'uuid/v4'

const CreateType = ({ match, saveBibliography }) => {
    const urlType = match.params.type.toLowerCase()
    const typeSelected = bibliographyTypes[urlType]

    if (!typeSelected) {
        return <Page404 />
    }

    let bibliographyState = {}
    
    const handleBibliographyChange = (elementState) => {
        bibliographyState = {...bibliographyState, ...elementState}
        // console.log(bibliographyState);
        
    }

    const handleBibliographySave = () => {
        saveBibliography({
            id: uuidv4(),
            type: match.params.type,
            data: bibliographyState
        })
    }

    const materialeType = Object.values(bibliographyTypes).filter(type => type.materialeType === typeSelected.materialeType)

    return (
        <div className="create-container">
            <div className="create-banner">
                <div>
                    <div className="title">
                        <h2>Du har valgt: </h2>
                        <h3>{ typeSelected.title }</h3>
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
                {typeSelected.elements.map((Element, index) => (
                    <Element key={index} onStateUpdate={handleBibliographyChange} />
                ))}
            </div>
            <div className="create-cta">
                <Button onClick={handleBibliographySave}> Gem </Button>
            </div>
        </div>
    )
}

export default connect(null, { saveBibliography })(CreateType)
