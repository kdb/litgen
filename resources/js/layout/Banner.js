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
    const seletedFormat = options[options.findIndex(startValue)]

    const description = bannerDescriptions[seletedFormat.type]
    return (
        <div>
            <div className="title">
                <h2>Du har valgt: </h2>
                <h1>{ citationType.formatTitle }</h1>
            </div>
            {
                description && <p>{description}</p>
            }
            <h4>Alle felter med * skal som minimum udfyldes.</h4>
            {
                options.length > 1 && <>
                    <h3>Format</h3>
                    <Select 
                        isSearchable={false}
                        options={options} 
                        value={seletedFormat}
                        onChange={(e) => { history.push(`/opret/${e.urlSlug}`) }}
                        className="react-select-container"
                        />
                </>
            }
        </div>
    )
}

const bannerDescriptions = {
    book: "Brug ‘del af bog’, hvis du vil registrere en del af en antologi, eller hvis bogen består af bidrag fra forskellige forfattere. Har du derimod brugt enkelte dele af en bog med samme forfatter, skal du vælge kildetypen ‘bog’."
}

export default Banner
