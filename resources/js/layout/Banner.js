import React from 'react'

const Banner = ({ bibliographySelected, materialeType }) => {
    return (
        <div>
            <div className="title">
                <h2>Du har valgt: </h2>
                <h3>{ bibliographySelected.title }</h3>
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
    )
}

export default Banner