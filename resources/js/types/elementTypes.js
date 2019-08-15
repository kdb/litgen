import React, { useState, useEffect } from 'react'
import Input from '../components/Input'
import uuidv4 from 'uuid/v4'

import Button from '../components/Button'

import { InputFieldType, InputListType } from './inputTypes'

const ElementWrapper = ({children, className = ''}) => {
    return (
        <div className={`element-container ${className}`}>
            {children}
        </div>
    )
}

export const AuthorElement = ({ onStateUpdate, initialBibliographyState }) => {
    return (
        <ElementWrapper className={authorDropdownElement.className}>
            <InputListType
                initialBibliographyState={initialBibliographyState}
                onStateUpdate={onStateUpdate}
                inputObject={authorDropdownElement}
            />
        </ElementWrapper>
    )
}


export const TitleElement = ({ onStateUpdate, initialBibliographyState }) => {
    return (
        <ElementWrapper className={titleInputElement.className}>
            <InputFieldType
                onStateUpdate={onStateUpdate}
                inputObject={titleInputElement}
                initialBibliographyState={initialBibliographyState}
            />
        </ElementWrapper>
    )
}

export const VersionElement = ({ onStateUpdate, initialBibliographyState}) => {
    return (
        <ElementWrapper className={versionInputElement.className}>
            <InputFieldType
                onStateUpdate={onStateUpdate}
                inputObject={versionInputElement}
                initialBibliographyState={initialBibliographyState}
            />
        </ElementWrapper>
    )
}

export const PublisherElement = ({ onStateUpdate, initialBibliographyState }) => {
    return (
        <ElementWrapper className={publisherInputElement.className}>
            <InputFieldType
                onStateUpdate={onStateUpdate}
                inputObject={publisherInputElement}
                initialBibliographyState={initialBibliographyState}
            />
        </ElementWrapper>
    )
}

const authorDropdownElement = {
    meta: {
        title: "Forfatter",
        keyName: 'author',
        
    },
    className: "element-author",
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
    className: "element-title",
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
    className: `element-version`,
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
    className: `element-publisher`,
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


// KEY NAME SKAL VÆRE SIKRE