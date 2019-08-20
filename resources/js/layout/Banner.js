import React from 'react'
import { withRouter } from 'react-router-dom'
import Dropdown from 'react-dropdown'
import 'react-dropdown/style.css'

const Banner = ({ citationType, materialType, history, match }) => {
    const options = materialType.map((item, index) => ({
        value: index,
        label: item.title
    }))

    return (
        <div>
            <div className="title">
                <h2>Du har valgt: </h2>
                <h3>{ citationType.title }</h3>
            </div>
            <h4>Alle felter med * SKAL udfyldes for at referencen vises korrekt! </h4>
            <h3>Format</h3>
            <Dropdown
                value={options[materialType.findIndex(materiale => materiale.urlSlug === match.params.type)]}
                options={options} 
                onChange={(e) => {
                    history.push(`/opret/${materialType[e.value].urlSlug}`)
                }}
                placeholder="Select an option"
            />
{/* 
            {
                <ul>
                    {
                        materialType.map(item => <li key={item.title}>{item.title}</li> )
                    }
                </ul>
            } */}
        </div>
    )
}

export default withRouter(Banner)
