import React from 'react'
import Dropdown from 'react-dropdown'
import { connect } from 'react-redux';
import 'react-dropdown/style.css'

const Banner = ({ citationType, materialType, history, match, bibliography }) => {
    const options = materialType.map((item, index) => ({
        value: index,
        label: item.materialTitle,
        type: item.type,
        urlSlug: item.urlSlug
    }))

    const paramSlugType = match.params.type
    const paramSlugId = match.params.id
    
    const startValue = paramSlugType
        ? materiale => materiale.urlSlug === paramSlugType
        : materiale => materiale.type === bibliography[paramSlugId].type

    return (
        <div>
            <div className="title">
                <h2>Du har valgt: </h2>
                <h2>{ citationType.formatTitle }</h2>
            </div>
            <h4>Alle felter med * SKAL udfyldes for at referencen vises korrekt! </h4>
            {
                options.length > 1 && <>
                    <h3>Format</h3>
                    <Dropdown
                        value={options[options.findIndex(startValue)]}
                        options={options}
                        onChange={(e) => {
                            history.push(`/opret/${materialType[e.value].urlSlug}`)
                        }}
                        placeholder="Select an option"
                    />
                </>
            }
        </div>
    )
}

export default Banner
