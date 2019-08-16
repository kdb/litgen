import React from 'react'

const Banner = ({ citationType, materialType }) => {
    return (
        <div>
            <div className="title">
                <h2>Du har valgt: </h2>
                <h3>{ citationType.title }</h3>
            </div>
            <h4>Alle felter med * SKAL udfyldes for at referencen vises korrekt! </h4>
            <h3>Format<span>*</span></h3>
            {
                <ul>
                    {
                        materialType.map(item => <li key={item.title}>{item.title}</li> )
                    }
                </ul>
            }
        </div>
    )
}

export default Banner
