import {submitCitation, getCitationType } from './utils'

describe('onlineRecordingsType', () => {
    const citationType = getCitationType('online-optagelser')

    // Alle obligatoriske felter:
    it('renders simple case', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_TYPE_OF_RECORDINGS: {
                FIELD_TYPE_OF_RECORDINGS: '{type af online optagelse}'
            },
            SECTION_PUBLISHER_PERSONS: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. ({år}, {dag}. {måned}). <i>{titel}</i> [{type af online optagelse}]. {site navn}. {url}')
    })

    it('renders with additional information', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_TYPE_OF_RECORDINGS: {
                FIELD_TYPE_OF_RECORDINGS: '{type af online optagelse}'
            },
            SECTION_PUBLISHER_PERSONS: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. [{uddybende oplysninger}]. ({år}, {dag}. {måned}). <i>{titel}</i> [{type af online optagelse}]. {site navn}. {url}')
    })

    it('renders with author alias', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_TYPE_OF_RECORDINGS: {
                FIELD_TYPE_OF_RECORDINGS: '{type af online optagelse}'
            },
            SECTION_PUBLISHER_PERSONS: {
                fields: [{
                    FIELD_AUTHOR_FIRST_NAME: '{alias}',
                    FIELD_AUTHOR_LAST_NAME: ''
                }],
                checkboxes: {
                    FIELD_AUTHOR_ALIAS: true
                }
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{alias}. [{uddybende oplysninger}]. ({år}, {dag}. {måned}). <i>{titel}</i> [{type af online optagelse}]. {site navn}. {url}')
    })

    // LIT-253
    it('renders with multiple publishers', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_TYPE_OF_RECORDINGS: {
                FIELD_TYPE_OF_RECORDINGS: '{type af online optagelse}'
            },
            SECTION_PUBLISHER_PERSONS: {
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
            SECTION_RELEASE_DATE__true: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}., {efternavn2}, {fornavnsinitialer2}. & {efternavn3}, {fornavnsinitialer3}. ({år}, {dag}. {måned}). <i>{titel}</i> [{type af online optagelse}]. {site navn}. {url}')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_TYPE_OF_RECORDINGS: {
                FIELD_TYPE_OF_RECORDINGS: '{uddybende oplysninger}'
            },
            SECTION_PUBLISHER_PERSONS: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. ({år}) {titel}')
    })
})
