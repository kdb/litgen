import {submitCitation, getCitationType } from './utils'

describe('programOnly', () => {
    const citationType = getCitationType('program')


    it('renders simple case', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}',
            },
            SECTION_INSTRUCTOR: {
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
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Instruktør). ({år}). <i>{titel}</i> [{uddybende oplysninger}]. {produktionsselskab}.')
    })

    // LIT-134
    it('renders with url', () => {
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
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        data.SECTION_PROGRAM_PRODUCTION = {
            FIELD_NAME: '{produktionsselskab}',
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Instruktør). ({år}). <i>{titel}</i> [{uddybende oplysninger}]. {produktionsselskab}. {url}')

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
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Instruktør). ({år}). <i>{titel}</i> [{uddybende oplysninger}]. {produktionsselskab}.')
    })

    // LIT-199
    it('renders with multiple instructors', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_INSTRUCTOR: {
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
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Instruktør), {efternavn2}, {fornavnsinitialer2}. (Instruktør) & {efternavn3}, {fornavnsinitialer3}. (Instruktør). ({år}). <i>{titel}</i> [{uddybende oplysninger}]. {produktionsselskab}.')
    })

    // LIT-256
    it('renders with instructor alias', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}',
            },
            SECTION_INSTRUCTOR: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{not shown}',
                    FIELD_AUTHOR_FIRST_NAME: '{alias}'
                }],
                checkboxes: {
                    FIELD_AUTHOR_ALIAS: true,
                }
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
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{alias} (Instruktør). ({år}). <i>{titel}</i> [{uddybende oplysninger}]. {produktionsselskab}.')
    })

    // LIT-218
    it('renders with multiple instructor aliases', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}',
            },
            SECTION_INSTRUCTOR: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{not shown}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{not shown}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias2}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{not shown}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias3}'
                    }
                ],
                checkboxes: {
                    FIELD_AUTHOR_ALIAS: true,
                }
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
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{alias} (Instruktør), {alias2} (Instruktør) & {alias3} (Instruktør). ({år}). <i>{titel}</i> [{uddybende oplysninger}]. {produktionsselskab}.')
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
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. ({år}) {titel}')
    })
})
