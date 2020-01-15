import {submitCitation, getCitationType } from './utils'

describe('programSerieType', () => {
    const citationType = getCitationType('program-serie')


    // TV-fiktion serie: Alle obligatoriske felter
    it('renders simple case', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PRODUCER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_PROGRAM_PRODUCTION: {
                FIELD_NAME: '{produktionsselskab}',
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Producer). ({år}). <i>{titel}</i> [{uddybende oplysninger}]. {produktionsselskab}.')
    })

    // LIT-134
    it('renders with optional city', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PRODUCER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        data.SECTION_PROGRAM_PRODUCTION = {
            FIELD_NAME: '{produktionsselskab}',
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Producer). ({år}). <i>{titel}</i> [{uddybende oplysninger}]. {produktionsselskab}.')

    })

    // TV-fiktion serie: Alle obligatoriske felter + Titel på episode
    it('renders with all data', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PRODUCER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_PROGRAM_PRODUCTION: {
                FIELD_NAME: '{produktionsselskab}',
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Producer). ({år}). <i>{titel}</i> [{uddybende oplysninger}]. {produktionsselskab}. {url}')
    })

    // LIT-199
    it('renders with multiple producers', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PRODUCER: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer2}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{efternavn3}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer3}'
                    },
                ]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_PROGRAM_PRODUCTION: {
                FIELD_NAME: '{produktionsselskab}',
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Producer), {efternavn2}, {fornavnsinitialer2}. (Producer) & {efternavn3}, {fornavnsinitialer3}. (Producer). ({år}). <i>{titel}</i> [{uddybende oplysninger}]. {produktionsselskab}. {url}')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PRODUCER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_PROGRAM_PRODUCTION: {
                FIELD_NAME: '{produktionsselskab}',
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. ({år}) {titel}')
    })
})
