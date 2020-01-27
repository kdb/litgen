import {submitCitation, getCitationType } from './utils'

describe('visualArtworkPhysical', () => {
    const citationType = getCitationType('kunstværk-fysisk-sted')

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
            SECTION_PHYSICAL_LOCATION: {
                FIELD_LOCATION: '{sted}',
                FIELD_CITY: '{by}',
                FIELD_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{kunstnerefternavn}, {fornavns initialer}. ({produktionsår}). <i>{titel}</i> [{type af kunstværk}]. {sted}, {by}, {land}.')
    })

    // LIT-134
    it('renders with optional country', () => {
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
            SECTION_PHYSICAL_LOCATION: {
                FIELD_LOCATION: '{sted}',
                FIELD_CITY: '{by}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{kunstnerefternavn}, {fornavns initialer}. ({produktionsår}). <i>{titel}</i> [{type af kunstværk}]. {sted}, {by}.')
    })

    // LIT-273
    it('renders multiple artists', () => {
        const data = {
            SECTION_ART_ARTIST: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{kunstner efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{kunstner initialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{kunstner efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{kunstner initialer2}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{kunstner efternavn3}',
                        FIELD_AUTHOR_FIRST_NAME: '{kunstner initialer3}'
                    },
                ]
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
            SECTION_PHYSICAL_LOCATION: {
                FIELD_LOCATION: '{sted}',
                FIELD_CITY: '{by}',
                FIELD_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{kunstner efternavn}, {kunstner initialer}., {kunstner efternavn2}, {kunstner initialer2}. & {kunstner efternavn3}, {kunstner initialer3}. ({produktionsår}). <i>{titel}</i> [{type af kunstværk}]. {sted}, {by}, {land}.')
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
            SECTION_PHYSICAL_LOCATION: {
                FIELD_LOCATION: '{sted}',
                FIELD_CITY: '{by}',
                FIELD_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{kunstnerefternavn}, {fornavns initialer}. ({produktionsår}) {titel}')
    })
})
