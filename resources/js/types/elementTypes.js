import React from 'react'
import uuidv4 from 'uuid/v4'

import { InputFieldType, InputListType } from './inputTypes'
import { INPUT_FIELD_TYPES } from '../types/inpuFieldTypes'

const  {
    FIELD_PUBLICATION_DATE: FIELD_PUBLICATION_DATE,
    FIELD_PUBLICATION_YEAR: FIELD_PUBLICATION_YEAR,
    FIELD_PUBLICATION_EDITION: FIELD_PUBLICATION_EDITION,
    FIELD_PUBLICATION_SERIE: FIELD_PUBLICATION_SERIE,
    FIELD_PUBLISHER_NAME: FIELD_PUBLISHER_NAME,
    FIELD_PUBLISHER_COUNTRY: FIELD_PUBLISHER_COUNTRY,
    FIELD_PUBLISHER_CITY: FIELD_PUBLISHER_CITY,
    FIELD_PAGENR_FROM: FIELD_PAGENR_FROM,
    FIELD_PAGENR_TO: FIELD_PAGENR_TO,
    FIELD_SOURCE_TITLE: FIELD_SOURCE_TITLE,
    FIELD_UNDER_TITLE: FIELD_UNDER_TITLE,
    FIELD_PART_TITLE: FIELD_PART_TITLE,
    FIELD_DOI: FIELD_DOI,
    FIELD_URL_OR_DB: FIELD_URL_OR_DB,
    FIELD_EDUCATION_AND_INSTITUTION: FIELD_EDUCATION_AND_INSTITUTION,
    FIELD_ADDTIONAL_ANNOTATIONS: FIELD_ADDTIONAL_ANNOTATIONS,
    FIELD_AUTHOR_FIRST_NAME: FIELD_AUTHOR_FIRST_NAME,
    FIELD_AUTHOR_LAST_NAME: FIELD_AUTHOR_LAST_NAME,
    FIELD_AUTHOR_ALIAS: FIELD_AUTHOR_ALIAS,
    FIELD_AUTHOR_UNKNOWN: FIELD_AUTHOR_UNKNOWN,
    FIELD_AUTHOR_UNKNOWN_PART: FIELD_AUTHOR_UNKNOWN_PART,
    FIELD_AUTHOR_ANONYMOUS: FIELD_AUTHOR_ANONYMOUS,
    FIELD_AUTHOR_ANONYMOUS_PART: FIELD_AUTHOR_ANONYMOUS_PART,
    FIELD_AUTHOR_EDITOR: FIELD_AUTHOR_EDITOR
} = INPUT_FIELD_TYPES


export const ElementType = (props) => {
    const { onStateUpdate, initialCitationState, elementTypeData } = props
    const { componentType, className, options } = elementTypeData
    const ComponentType = componentType
    return (
        <div className={`element-container ${className}`}>
            <ComponentType
                initialCitationState={initialCitationState}
                onStateUpdate={onStateUpdate}
                inputObject={options}
            />
        </div>
    )
}

const COMPONENT_TYPES = {
    INPUT_FIELD: InputFieldType,
    INPUT_LIST: InputListType
}

const authorDropdownElement = {
    meta: {
        title: "Forfatter",
        keyName: 'author'
    },
    fields: {
        inputs: [
            {
                id: uuidv4(),
                title: null,
                keyName: 'author-lastname',
                label: 'Efternavn',
                placeholder: 'eks. Bennike',
            },
            {
                id: uuidv4(),
                title: null,
                keyName: 'author-firstname',
                label: 'Fornavn',
                placeholder: 'eks. Solveig',
            }
        ],
        checkboxes: [
            {
                id: uuidv4(),
                title: null,
                keyName: 'author-unknown',
                label: 'Ingen forfatter',
                placeholder: null,
            },
            {
                id: uuidv4(),
                title: null,
                keyName: 'author-anonymous',
                label: 'Anonym forfatter',
                placeholder: null,
            }
        ]
    }
}

const titleInputElement = {
    meta: null,
    fields: [
        {
            id: uuidv4(),
            title: 'Title / undertitle',
            keyName: 'title',
            label: null,
            placeholder: 'eks. Faglige forbindelser i dansk'
        }
    ]
}

const versionInputElement = {
    meta: null,
    fields: [
        {
            id: uuidv4(),
            title: 'Bind nr.',
            keyName: 'bindnr',
            label: null,
            placeholder: 'eks. 1'
        },
        {
            id: uuidv4(),
            title: 'Udgave.',
            keyName: 'udgave',
            label: null,
            placeholder: 'eks. 1. udgave'
        },
        {
            id: uuidv4(),
            title: 'Udgivelsesår.',
            keyName: 'udgivelsesår',
            label: null,
            placeholder: 'eks. 2005'
        }
    ]
}

const publisherInputElement = {
    meta: null,
    fields: [
        {
            id: uuidv4(),
            title: 'Forlag',
            keyName: 'forlag',
            label: 'Forlagest navn',
            placeholder: 'eks. Dansklærerforenings Forlag'
        },
        {
            id: uuidv4(),
            title: null,
            keyName: 'land',
            label: 'Land',
            placeholder: 'eks. Danmark'
        },
        {
            id: uuidv4(),
            title: null,
            keyName: 'by',
            label: 'By',
            placeholder: 'eks. Frederiksberg'
        }
    ]
}

export const ELEMENT_TYPES = {
    ELEMENT_AUTHOR: {
        key: "ELEMENT_AUTHOR",
        componentType: COMPONENT_TYPES.INPUT_LIST,
        className: "element-author",
        options: authorDropdownElement
    },
    ELEMENT_TITLE: {
        key: "ELEMENT_TITLE",
        componentType: COMPONENT_TYPES.INPUT_FIELD,
        className: "element-title",
        options: titleInputElement
    },
    ELEMENT_VERSION: {
        key: "ELEMENT_VERSION",
        componentType: COMPONENT_TYPES.INPUT_FIELD,
        className: `element-version`,
        options: versionInputElement
    },
    ELEMENT_PUBLISHER: {
        key: "ELEMENT_PUBLISHER",
        componentType: COMPONENT_TYPES.INPUT_FIELD,
        className: `element-publisher`,
        options: publisherInputElement
    }
}
