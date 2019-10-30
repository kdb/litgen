import React from 'react'
import Select from 'react-select'

function createOptionItem (item, index) {
    return {
        value: index,
        label: item.materialTitle,
        type: item.type,
        urlSlug: item.urlSlug
    }
}

function sortByLabel( a, b ) {
    if ( a.label < b.label ){
        return -1;
    }
    if ( a.label > b.label ){
        return 1;
    }
    return 0;
}

const Banner = ({ citationType, materialType, history, match, bibliography }) => {
    const options = materialType
        .map(createOptionItem)
        .sort(sortByLabel)

    const paramSlugType = match.params.type
    const paramSlugId = match.params.id
    
    const startValue = paramSlugType
        ? materiale => materiale.urlSlug === paramSlugType
        : materiale => materiale.type === bibliography[paramSlugId].type

    return (
        <div>
            <div className="title">
                <h2>Du har valgt: </h2>
                <h1>{ citationType.formatTitle }</h1>
            </div>
            <h4>Alle felter med * SKAL udfyldes for at referencen vises korrekt! </h4>
            {
                options.length > 1 && <>
                    <h3>Format</h3>
                    <Select 
                        isSearchable={false}
                        options={options} 
                        defaultValue={options[options.findIndex(startValue)]}
                        onChange={(e) => { history.push(`/opret/${e.urlSlug}`) }}
                        className="react-select-container"
                        />
                </>
            }
        </div>
    )
}

export default Banner
