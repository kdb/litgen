import React from 'react';

import { mount } from 'enzyme';

import citationTypes from '../types/citationTypes'

import { INPUT_FIELD_TYPES } from '../types/inputFieldTypes'
import { COMPONENT_TYPES } from '../types/inputTypes'

window.scrollTo = jest.fn()

// Note that the braces means we're importing the unwrapped component.
import { Citation } from '../pages/Citation'

export const getCitationType = (slug) => {
    return citationTypes.find(({urlSlug}) => urlSlug === slug)
}

export const submitCitation = (citationType, data) => {
    const {urlSlug} = citationType
    const match = {params: {type: urlSlug, id: null}}, bibliography = [], navigate = {location: {'pathname': ''}, push: () => {}}
    console.log(match);
    
    let citation
    const saveCitation = (state) => {
        citation = state
    }
    const wrapper = mount(<Citation saveCitation={saveCitation} match={match} bibliography={bibliography} navigate={navigate}/>);

    const sectionsByName = {}
    citationType.sections.forEach(section => {
        sectionsByName[section.keyName] = section
    })

    Object.keys(data).forEach(sectionName =>  {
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
        if (!handleSection(wrapper, sectionName, sectionsByName[sectionName], section)) {
            // Handle input list component.
            if (section.fields || section.checkboxes) {
                if (section.fields) {
                    // Click the add button to add enough rows to fill.
                    for (var i = 1; i < section.fields.length; i++) {
                        let addMore =  wrapper.find('.test-' + sectionName + ' .section-add-inputrow button')
                        addMore.simulate('click')
                    }
                    // Handle InputToggleType toggle for alias.
                    if (section.test_toggle) {
                        const toggler = wrapper.find('.test-' + sectionName + ' Toggle input')
                        toggler.simulate('change', { target: { value: true }})
                    }
                    Object.keys(section.fields).forEach(index => {
                        Object.keys(section.fields[index]).forEach(fieldName => {
                            populateInput(wrapper, sectionName, fieldName + '-' + index, section.fields[index][fieldName]);
                        })
                    })
                }
                if (section.checkboxes) {
                    Object.keys(section.checkboxes).forEach(fieldName => {
                        populateCheckbox(wrapper, sectionName, fieldName, section.checkboxes[fieldName]);
                    })
                }
            }
            // Handle input field type.
            else {
                Object.keys(section).forEach(fieldName => {
                    // Handle InputToggleType toggle.
                    if (fieldName == 'test_toggle') {
                        const toggler = wrapper.find('.test-' + sectionName + ' Toggle input')
                        toggler.simulate('change', { target: { value: true }})
                    }
                    else {
                        populateInput(wrapper, sectionName, fieldName, section[fieldName]);
                    }
                })
            }}
    })

    // Find the submit button and click it.
    const submitButton = wrapper.find('.citation-cta button')
    submitButton.simulate('click')
    if (!citation) {
        throw citationType + " didn't validate. Check the supplied data"
    }
    return citation
}

const populateInput = (wrapper, sectionName, fieldName, value) => {
    // Use "input.{className}" in order to avoid hitting the
    // Input component as well as the input element.
    const element = wrapper.find('.test-' + sectionName + ' input.test-' + fieldName)
    if (!element.exists()) {
        console.log('Could not find .test-' + sectionName + ' input.test-' + fieldName)
        return
    }
    element.simulate('change', { target: { value: value}})
}

const populateCheckbox = (wrapper, sectionName, fieldName, value) => {
    // Use "input.{className}" in order to avoid hitting the
    // Input component as well as the input element.
    const element = wrapper.find('.test-' + sectionName + ' .test-' + fieldName + ' input')
    if (!element.exists()) {
        console.log('Could not find .test-' + sectionName + ' .test-' + fieldName + ' input')
        return
    }
    element.simulate('change', { target: { value: value}})
}

// This is the new system. The old code relies only on the supplied test data to try and figure out
// what fields and how to populate, while this also leans on the citation definitions, which makes it
// smarter.
const handleSection = (wrapper, sectionName, sectionType, section) => {
    if (sectionType.componentType == COMPONENT_TYPES.INPUT_FIELD_CHECKBOX) {
        const sectionWrapper = wrapper.find('.test-' + sectionName)
        if (section.fields) {
            handleFields(sectionWrapper, sectionType.fields, section.fields)
        }
        if (section.checkboxes) {
            handleCheckboxes(sectionWrapper, sectionType.checkboxes, section.checkboxes)
        }
        return true
    }

    return false
}

const handleFields = (wrapper, fieldDefs, fields) => {
    const fieldsByName = {}
    fieldDefs.forEach(field => {
        fieldsByName[field.field.keyName] = field.field
    })

    Object.keys(fields).forEach(fieldName => {
        if (!fieldsByName[fieldName]) {
            console.log('Unknown field ' + fieldName)
            return
        }

        handleField(wrapper, fieldsByName[fieldName], fields[fieldName])
    })
}

// Todo: should look at fieldDef.fieldType to figure out the proper
// handling of the field, but right now it only supports "input".
const handleField = (wrapper, fieldDef, data) => {
    // Use "input.{className}" in order to avoid hitting the Input
    // component as well as the input element.
    const element = wrapper.find('input.test-' + fieldDef.keyName)
    if (!element.exists()) {
        console.log('Could not find input.test-' + fieldDef.keyName)
        return
    }
    element.simulate('change', { target: { value: data}})
}

const handleCheckboxes = (wrapper, checkboxesDef, checkboxes) => {
    const checkboxesByName = {}
    checkboxesDef.forEach(checkbox => {
        checkboxesByName[checkbox.keyName] = checkbox
    })

    Object.keys(checkboxes).forEach(checkboxName => {
        if (!checkboxesByName[checkboxName]) {
            console.log('Unknown checkbox ' + checkboxName)
            return
        }

        handleCheckbox(wrapper, checkboxesByName[checkboxName], checkboxes[checkboxName])
    })
}

const handleCheckbox = (wrapper, checkboxDef, data) => {
    // Use "input.{className}" in order to avoid hitting the
    // Input component as well as the input element.
    const element = wrapper.find('.test-' + checkboxDef.keyName + ' input')
    if (!element.exists()) {
        console.log('Could not find .test-' + checkboxDef.keyName + ' input')
        return
    }
    element.simulate('change', { target: { value: data}})
}
