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

    // LIT-273
    it('renders renders multiple artists', () => {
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
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{kunstner efternavn}, {kunstner initialer}., {kunstner efternavn2}, {kunstner initialer2}. & {kunstner efternavn3}, {kunstner initialer3}. ({produktionsår}). <i>{titel}</i> [{type af kunstværk}]. {site navn}. {url}')
    })

    // LIT-272
    it('renders with unknown artist', () => {
        const data = {
            SECTION_ART_ARTIST: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{ignored}',
                    FIELD_AUTHOR_FIRST_NAME: '{ignored}'
                }],
                checkboxes: {
                    FIELD_ARTIST_UNKNOWN: true
                }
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
        expect(citationType.render(citation.data)).toEqual('<i>{titel}</i> [{type af kunstværk}]. ({produktionsår}). {site navn}. {url}')
    })

    // LIT-272
    it('renders with artist aliases', () => {
        const data = {
            SECTION_ART_ARTIST: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{ignored}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{ignored}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias2}'
                    },
                ],
                checkboxes: {
                    FIELD_AUTHOR_ALIAS: true
                }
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
        expect(citationType.render(citation.data)).toEqual('{alias} & {alias2}. ({produktionsår}). <i>{titel}</i> [{type af kunstværk}]. {site navn}. {url}')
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

    it('supplies a sort key when artist unknown', () => {
        const data = {
            SECTION_ART_ARTIST: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{kunstnerefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}'
                }],
                checkboxes: {
                    FIELD_ARTIST_UNKNOWN: true
                }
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
        expect(citationType.sortKey(citation.data)).toEqual('{titel} ({produktionsår})')
    })
})
