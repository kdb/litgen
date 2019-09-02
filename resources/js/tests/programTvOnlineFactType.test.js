import {submitCitation, getCitationType } from './utils'

describe('programTvOnlineFactType', () => {
    const citationType = getCitationType('program-tv-online-fakta')


    // TV-Fakta Program. Alle obligatoriske felter
    it('renders simple case', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_ORGANIZER: {
                FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
            },
            SECTION_EDITOR: {},
            SECTION_RELEASE_DATE__true: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}',
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Tilrettelægger). ({år}, {dag}. {måned}). <i>{titel}</i> [{uddybende oplysninger}]. Lokaliseret på {url}')
    })

    it('renders with all data', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_ORGANIZER: {
                FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
            },
            SECTION_EDITOR: {
                fields: [{
                    FIELD_EDITOR_LAST_NAME: '{editor efternavn}',
                    FIELD_EDITOR_FIRST_NAME: '{editor fornavnsinitialer}'
                }]
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}',
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Tilrettelægger) & {editor efternavn}, {editor fornavnsinitialer}. (Redaktør). ({år}, {dag}. {måned}). <i>{titel}</i> [{uddybende oplysninger}]. Lokaliseret på {url}')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_ORGANIZER: {
                FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
            },
            SECTION_EDITOR: {},
            SECTION_RELEASE_DATE__true: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}',
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. ({år}) {titel}')
    })
})
