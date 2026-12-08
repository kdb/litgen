import React from 'react';
import { cleanup, render, fireEvent, screen, getByTestId, queryByTestId, getByRole } from '@testing-library/react';
import citationTypes from '../types/citationTypes';
import { COMPONENT_TYPES } from '../types/inputTypes';
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import fetch from "cross-fetch";
import { INPUT_FIELD_TYPES } from "../../../resources/js/types/inputFieldTypes";

// jsdom doesn't have window.scrollTo, so we'll mock it.
window.scrollTo = jest.fn()

// useNavigate and useLocation requires a router, but we're not testing those parts.
const mockedUsedNavigate = jest.fn()
// We'll update this mock with the required values in submitCitation.
const mockedUsedParams = jest.fn()

jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: () => mockedUsedNavigate,
    useLocation: () => mockedUsedNavigate,
    useParams: () => mockedUsedParams(),
}))

// Note that the braces means we're importing the unwrapped component.
import { Citation } from '../pages/Citation'

export const getCitationType = (slug) => {
    return citationTypes.find(({ urlSlug }) => urlSlug === slug);
}

export const getInputFieldType = (name) => {
    return INPUT_FIELD_TYPES[name];
}

export const submitCitation = (citationType, data) => {
    const { urlSlug } = citationType
    const bibliography = []

    mockedUsedParams.mockReturnValue({ type: urlSlug, id: null });

    let citation
    const saveCitation = (state) => {
        citation = state
    }

    // If called multiple times in a single test, we need to clean up before re-rendering.
    cleanup()
    const fbiApiClient = new ApolloClient({
        link: new HttpLink({
            uri: 'https://fbi-api.dbc.dk/opac/graphql', fetch, headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer`
            }
        }),
        cache: new InMemoryCache(),
    });
    render(<ApolloProvider client={fbiApiClient}><Citation saveCitation={saveCitation} bibliography={bibliography} /></ApolloProvider>);

    const sectionsByName = {}
    citationType.sections.forEach(section => {
        sectionsByName[section.keyName] = section
    })

    Object.keys(data).forEach(sectionName => {
        if (!sectionsByName[sectionName]) {
            console.log('Unknown section ' + sectionName)
            return
        }

        let section = data[sectionName]

        // This is in a state of transition. Let the new handleSection
        // have a stab at it, and if it returns false (meaning it
        // didn't find anything it supports), fall back to the old
        // implementation.

        //handleSection is the new implementation, the content of the if block is the old.
        if (!handleSection(sectionName, sectionsByName[sectionName], section)) {
            throw "Unknown section"
        }
    })

    // Find the submit button and click it.
    fireEvent.click(screen.getByRole('button', { name: /gem$/i }))
    if (!citation) {
        throw citationType + " didn't validate. Check the supplied data"
    }
    return citation
}

const handleSection = (sectionName, sectionType, section) => {
    if (sectionType.componentType == COMPONENT_TYPES.INPUT_LIST) {
        const sectionContainer = screen.getByTestId('section-' + sectionName)
        if (section.fields) {
            handleMultipleFields(sectionContainer, sectionType.fields, section.fields)
        }

        if (section.checkboxes) {
            handleCheckboxes(sectionContainer, sectionType.checkboxes, section.checkboxes)
        }

        return true
    } else if (sectionType.componentType == COMPONENT_TYPES.INPUT_FIELD) {
        const sectionContainer = screen.getByTestId('section-' + sectionName)
        handleFields(sectionContainer, sectionType.fields, section)

        return true
    } else if (sectionType.componentType == COMPONENT_TYPES.INPUT_FIELD_CHECKBOX) {
        const sectionContainer = screen.getByTestId('section-' + sectionName)
        if (section.fields) {
            handleFields(sectionContainer, sectionType.fields, section.fields)
        }
        if (section.checkboxes) {
            handleCheckboxes(sectionContainer, sectionType.checkboxes, section.checkboxes)
        }
        return true
    } else if (sectionType.componentType == COMPONENT_TYPES.INPUT_TOGGLE_FIELD) {
        const sectionContainer = screen.getByTestId('section-' + sectionName)
        const sectionValues = section
        if (section.test_toggle) {
            const toggle = getByTestId(sectionContainer, 'toggle-' + sectionName)
            fireEvent.click(toggle)
            delete sectionValues.test_toggle
        }
        handleFields(sectionContainer, sectionType.fields, sectionValues)
        return true
    }

    return false
}

const handleFields = (container, fieldDefs, fields) => {
    const fieldsByName = {}
    fieldDefs.forEach(field => {
        fieldsByName[field.field.keyName] = field.field
    })

    Object.keys(fields).forEach(fieldName => {
        if (!fieldsByName[fieldName]) {
            console.log('Unknown field ' + fieldName)
            return
        }

        handleField(container, fieldsByName[fieldName].keyName, fields[fieldName])
    })
}

const handleMultipleFields = (container, fieldDefs, fields) => {
    const fieldsByName = {}
    fieldDefs.forEach(field => {
        fieldsByName[field.field.keyName] = field.field
    })

    var index = 0
    fields.forEach(field => {
        Object.keys(field).forEach(fieldName => {
            if (!fieldsByName[fieldName]) {
                console.log('Unknown field ' + fieldName)
                return
            }

            handleField(container, fieldsByName[fieldName].keyName + '-' + index, field[fieldName])
        })
        index++
    })
}

const handleField = (container, keyName, data) => {
    if (!queryByTestId(container, 'field-' + keyName)) {
        // Try to add another row.
        const addMore = getByRole(container, 'button', { name: /tilføj/i })
        fireEvent.click(addMore)
    }
    const field = getByTestId(container, 'field-' + keyName)
    fireEvent.change(field, { target: { value: data } })
}

const handleCheckboxes = (container, checkboxesDef, checkboxes) => {
    const checkboxesByName = {}
    checkboxesDef.forEach(checkbox => {
        checkboxesByName[checkbox.keyName] = checkbox
    })

    Object.keys(checkboxes).forEach(checkboxName => {
        if (!checkboxesByName[checkboxName]) {
            console.log('Unknown checkbox ' + checkboxName)
            return
        }

        handleCheckbox(container, checkboxesByName[checkboxName].keyName, checkboxes[checkboxName])
    })
}

const handleCheckbox = (container, keyName, data) => {
    const field = getByTestId(container, 'checkbox-' + keyName)
    fireEvent.click(field)
}
