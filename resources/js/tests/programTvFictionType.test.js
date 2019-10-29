import {submitCitation, getCitationType } from './utils'

describe('programTvFictionType', () => {
    const citationType = getCitationType('program-tv-fiction')


    // TV-fiktion serie: Alle obligatoriske felter
    it('renders simple case', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_INSTRUCTOR: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER__false: {},
            SECTION_PROGRAM_SCRIPT_WRITER: {},
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_PROGRAM_PRODUCTION: {
                FIELD_NAME: '{produktionsselskab}',
                FIELD_CITY: '{by}',
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Instruktør). ({år}). <i>{titel}</i> [{uddybende oplysninger}]. {by}: {produktionsselskab}.')
    })

    // LIT-134
    it('renders with optional city', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_INSTRUCTOR: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER__false: {},
            SECTION_PROGRAM_SCRIPT_WRITER: {},
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        data.SECTION_PROGRAM_PRODUCTION = {
            FIELD_NAME: '{produktionsselskab}',
            FIELD_CITY: '{by}',
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Instruktør). ({år}). <i>{titel}</i> [{uddybende oplysninger}]. {by}: {produktionsselskab}.')

    })

    // TV-fiktion serie: Alle obligatoriske felter + Titel på episode
    it('renders with all data', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_INSTRUCTOR: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER__false: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producer efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producer initialer}'
                }]
            },
            SECTION_PROGRAM_SCRIPT_WRITER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{manus efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{manus fornavnsinitialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_PROGRAM_PRODUCTION: {
                FIELD_NAME: '{produktionsselskab}',
                FIELD_CITY: '{by}',
                FIELD_COUNTRY: '{land}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{manus efternavn}, {manus fornavnsinitialer}. (Manuskriptforfatter) & {efternavn}, {fornavnsinitialer}. (Instruktør). ({år}). I: {producer initialer}. {producer efternavn} (Producent), <i>{titel}</i> [{uddybende oplysninger}]. {by}, {land}: {produktionsselskab}.')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_INSTRUCTOR: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER__false: {},
            SECTION_PROGRAM_SCRIPT_WRITER: {},
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_PROGRAM_PRODUCTION: {
                FIELD_NAME: '{produktionsselskab}',
                FIELD_CITY: '{by}',
                FIELD_COUNTRY: '{city}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. ({år}) {titel}')
    })
})
