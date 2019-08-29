import {submitCitation, getCitationType } from './utils'

describe('audiobookStreamingType', () => {
    const citationType = getCitationType('lydbog-streaming')

    // Alle obligatoriske felter udfyldt
    it('renders simple case', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{

                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavns initialer}. ({år}). <i>{titel}: {undertitel}</i> [Streaming]. Lokaliseret på {url}')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{

                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatterefternavn}, {fornavns initialer}. ({år}) {titel}: {undertitel}')
    })
})
