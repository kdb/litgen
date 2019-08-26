import React from 'react';
import { mount } from 'enzyme';
import TestUtils from 'react-dom/test-utils'; // ES6

// Note that the braces means we're importing the unwrapped component.
import { Citation } from '../pages/Citation'

import citationTypes from '../types/citationTypes'

window.scrollTo = jest.fn()

const submitCitation = (type, data) => {
    const match = {params: {type: type, id: null}}, bibliography = [], history = {push: () => {}}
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
                populateInput(wrapper, sectionName, fieldName, section[fieldName]);
            })
        }
    })

    // Find the submit button and click it.
    const submitButton = wrapper.find('.citation-cta button')
    submitButton.simulate('click')
    return citation
}

const populateInput = (wrapper, sectionName, fieldName, value) => {
    // Use "input.{className}" in order to avoid hitting the
    // Input component as well as the input element.
    const element = wrapper.find('.test-' + sectionName + ' input.test-' + fieldName)
    // console.log('.test-' + sectionName + ' input.test-' + fieldName)
    if (element.length !== 1) {
        console.log('Could not find .test-' + sectionName + ' input.test-' + fieldName)
    }
    // console.log(element.debug())
    element.simulate('change', { target: { value: value}})
}

const populateCheckbox = (wrapper, sectionName, fieldName, value) => {
    // Use "input.{className}" in order to avoid hitting the
    // Input component as well as the input element.
    const element = wrapper.find('.test-' + sectionName + ' .test-' + fieldName + ' input')
    // console.log('.test-' + sectionName + ' input.test-' + fieldName)
    if (element.length !== 1) {
        console.log('Could not find .test-' + sectionName + ' .test-' + fieldName + ' input')
    }
    // console.log(element.debug())
    element.simulate('change', { target: { value: value}})
}

describe('bookType', () => {
    const citationType = citationTypes.find(({type}) => type === 'book')

    // Alle obligatoriske felter udfyldt
    it('renders simple case', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__book: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation('bog', data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}</i> ({udgave}.udgave). {by}, {land}: {forlag}.')
    })

    it('handles 1st edition', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__book: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '1'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }
        const citation = submitCitation('bog', data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}</i>. {by}, {land}: {forlag}.')
    })

    // Alle obligatoriske felter + undertitel.
    it('renders with subtitle', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__book: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }
        const citation = submitCitation('bog', data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}: {undertitel}</i> ({udgave}.udgave). {by}, {land}: {forlag}.')
    })

    // Alle oligatoriske felter og 1 forfatter.
    // (covered by 'renders simple case')

    // Alle obligatoriske felter udfyldt og 2-7 forfattere.
    it('handles multiple authors', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials2}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn3}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials3}',
                    }
                ],
            },
            SECTION_VERSION__book: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }
        const citation = submitCitation('bog', data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}, {forfatter efternavn2}, {forfatter initials2}, & {forfatter efternavn3}, {forfatter initials3}. ({år}). <i>{titel}: {undertitel}</i> ({udgave}.udgave). {by}, {land}: {forlag}.')
    })

    // Alle obligatoriske felter udfyldt og  >8 forfattere.

    // Ukendt forfatter eller red.


    // Anonym forfatter
    it('renders with anonymous author', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                checkboxes: {
                    FIELD_AUTHOR_ANONYMOUS: true
                }
            },
            SECTION_VERSION__book: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }
        const citation = submitCitation('bog', data)
        expect(citationType.render(citation.data)).toEqual('Anonym. ({år}). <i>{titel}: {undertitel}</i> ({udgave}.udgave). {by}, {land}: {forlag}.')
    })


    // Kun redaktør
    it('renders with only editors', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                checkboxes: {
                    FIELD_AUTHOR_EDITOR: true
                }
            },
            SECTION_EDITOR: {
                fields: [{
                    FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                    FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                }],
            },
            SECTION_VERSION__book: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }
        const citation = submitCitation('bog', data)
        expect(citationType.render(citation.data)).toEqual('{redaktør efternavn}, {redaktør initials} (Red.). ({år}). <i>{titel}: {undertitel}</i> ({udgave}.udgave). {by}, {land}: {forlag}.')
    })

    // Flere redaktører
    it('renders with multiple editors', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                checkboxes: {
                    FIELD_AUTHOR_EDITOR: true
                }
            },
            SECTION_EDITOR: {
                fields: [
                    {
                        FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                        FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                    },
                    {
                        FIELD_EDITOR_LAST_NAME: '{redaktør efternavn2}',
                        FIELD_EDITOR_FIRST_NAME: '{redaktør initials2}',
                    }],
            },
            SECTION_VERSION__book: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }
        const citation = submitCitation('bog', data)
        expect(citationType.render(citation.data)).toEqual('{redaktør efternavn}, {redaktør initials}, & {redaktør efternavn2}, {redaktør initials2} (Red.). ({år}). <i>{titel}: {undertitel}</i> ({udgave}.udgave). {by}, {land}: {forlag}.')
    })

    // Ved flere bind i serien, hvor begge bind opgives
    it('handles multiple editions', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__book: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '2',
                FIELD_PUBLICATION_SERIE: '1-3'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }
        const citation = submitCitation('bog', data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}: {undertitel}</i> (2.udgave, Bind. 1-3). {by}, {land}: {forlag}.')
    })

    // Kun det ene bind opgives
    it('handles single editions', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__book: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '2',
                FIELD_PUBLICATION_SERIE: '3'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }
        const citation = submitCitation('bog', data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}: {undertitel}</i> (2.udgave, Bind 3). {by}, {land}: {forlag}.')
    })

})
