import React, { useState, useEffect } from 'react'
import uuidv4 from 'uuid/v4'

import { InputFieldType, InputListType } from './inputTypes'

export const ElementType = (props) => {
    const { onStateUpdate, initialBibliographyState, elementTypeData } = props
    const { componentType, className, options } = elementTypeData
    const ComponentType = componentType
    return (
        <div className={`element-container ${className}`}>
            <ComponentType 
                initialBibliographyState={initialBibliographyState}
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
