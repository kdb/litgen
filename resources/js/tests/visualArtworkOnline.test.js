import {submitCitation, getCitationType } from './utils'

describe('visualArtworkOnline', () => {
    const citationType = getCitationType('kunstværk-online')

    // Alle obligatoriske felter udfyldt
    it('renders simple case', () => {
        const data = {
            SECTION_ART_ARTIST: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{kunstnerefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}'
                }]
            },
            SECTION_PRODUCTION_YEAR: {
                FIELD_PRODUCTION_YEAR: '{produktionsår}'
            },
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_TYPE_OF_ART: {
                FIELD_TYPE_OF_ART: '{type af kunstværk}'
            },
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{kunstnerefternavn}, {fornavns initialer}. ({produktionsår}). <i>{titel}</i> [{type af kunstværk}]. {site navn}. {url}')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_ART_ARTIST: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{kunstnerefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}'
                }]
            },
            SECTION_PRODUCTION_YEAR: {
                FIELD_PRODUCTION_YEAR: '{produktionsår}'
            },
            SECTION_TITLE_title: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_TYPE_OF_ART: {
                FIELD_TYPE_OF_ART: '{type af kunstværk}'
            },
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{kunstnerefternavn}, {fornavns initialer}. ({produktionsår}) {titel}')
    })
})
