import React from 'react'

import { InputFieldType, InputListType } from './inputTypes'
import { INPUT_FIELD_TYPES } from './inputFieldTypes'

const {
    FIELD_PUBLICATION_DATE,
    FIELD_PUBLICATION_YEAR,
    FIELD_PUBLICATION_EDITION,
    FIELD_PUBLICATION_SERIE,
    FIELD_PUBLISHER_NAME,
    FIELD_PUBLISHER_COUNTRY,
    FIELD_PUBLISHER_CITY,
    FIELD_PAGENR_FROM,
    FIELD_PAGENR_TO,
    FIELD_SOURCE_TITLE,
    FIELD_UNDER_TITLE,
    FIELD_PART_TITLE,
    FIELD_DOI,
    FIELD_URL_OR_DB,
    FIELD_EDUCATION_AND_INSTITUTION,
    FIELD_ADDTIONAL_ANNOTATIONS,
    FIELD_AUTHOR_FIRST_NAME,
    FIELD_AUTHOR_LAST_NAME,
    FIELD_AUTHOR_ALIAS,
    FIELD_AUTHOR_UNKNOWN,
    FIELD_AUTHOR_UNKNOWN_PART,
    FIELD_AUTHOR_ANONYMOUS,
    FIELD_AUTHOR_ANONYMOUS_PART,
    FIELD_AUTHOR_EDITOR,
    FIELD_EDITOR_FIRST_NAME,
    FIELD_EDITOR_LAST_NAME
} = INPUT_FIELD_TYPES


/*
    Merginng 'required' and 'notRequired' arrays.
    Adding a property 'required' with a true/false boolean
*/

export const Sections = (props) => {
    const { onStateUpdate, initialCitationState, citationType } = props



    return <div><h1>test</h1></div>

    // const { componentType, className, options } = elementTypeData
    // const ComponentType = componentType
    // return (
    //     <div className={`section-container ${className}`}>
    //         <ComponentType
    //             initialCitationState={initialCitationState}
    //             onStateUpdate={onStateUpdate}
    //             inputObject={options}
    //         />
    //     </div>
    // )
}

const COMPONENT_TYPES = {
    INPUT_FIELD: InputFieldType,
    INPUT_LIST: InputListType
}

const SECTIONS = [
    SECTION_AUTHOR,
    SECTION_TITLE,
    SECTION_VERSION,
    SECTION_PUBLISHER,
]

const SECTION_AUTHOR = {
    keyName: "SECTION_AUTHOR",
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    fields: {
        inputs: [
            FIELD_AUTHOR_FIRST_NAME,
            FIELD_AUTHOR_LAST_NAME,
            FIELD_AUTHOR_ALIAS
        ],
        checkboxes: [
            FIELD_AUTHOR_UNKNOWN,
            FIELD_AUTHOR_UNKNOWN_PART,
            FIELD_AUTHOR_ANONYMOUS,
            FIELD_AUTHOR_ANONYMOUS_PART,
            FIELD_AUTHOR_EDITOR
        ]
    }
}
const SECTION_TITLE = {
    keyName: "SECTION_TITLE",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-title",
    fields: [
        FIELD_SOURCE_TITLE
    ]
}
const SECTION_VERSION = {
    keyName: "SECTION_VERSION",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-version`,
    fields: [
        FIELD_PUBLICATION_SERIE,
        FIELD_PUBLICATION_EDITION,
        FIELD_PUBLICATION_YEAR,
    ]
}
const SECTION_PUBLISHER = {
    keyName: "SECTION_PUBLISHER",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-publisher`,
    fields: [
        FIELD_PUBLISHER_NAME,
        FIELD_PUBLISHER_COUNTRY,
        FIELD_PUBLISHER_CITY
    ]
}