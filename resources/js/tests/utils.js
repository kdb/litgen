import React from 'react';

import { mount } from 'enzyme';

import citationTypes from '../types/citationTypes'

window.scrollTo = jest.fn()

// Note that the braces means we're importing the unwrapped component.
import { Citation } from '../pages/Citation'

export const getCitationType = (slug) => {
    return citationTypes.find(({urlSlug}) => urlSlug === slug)
}

export const submitCitation = (citationType, data) => {
    const {urlSlug} = citationType
    const match = {params: {type: urlSlug, id: null}}, bibliography = [], history = {location: {'pathname': ''}, push: () => {}}
    let citation
    const saveCitation = (state) => {
        citation = state
    }
    const wrapper = mount(<Citation saveCitation={saveCitation} match={match} bibliography={bibliography} history={history}/>);

    Object.keys(data).forEach(sectionName =>  {
        let section = data[sectionName]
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
        }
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
