import {submitCitation, getCitationType } from './utils'

describe('audiobookOtherFormatsType', () => {
    const citationType = getCitationType('lydbog-andre-formater')

    // Alle obligatoriske felter udfyldt
    it('renders simple case', () => {
        const data = {
            SECTION_DESCRIBE_FORMAT: {
                FIELD_DESCRIBE_FORMAT: '{format}'
            },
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
            SECTION_PUBLISHER__all_false: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavns initialer}. ({år}). <i>{titel}: {undertitel}</i> [{format}]. {by}, {land}: {forlag}.')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_DESCRIBE_FORMAT: {
                FIELD_DESCRIBE_FORMAT: '{format}'
            },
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
            SECTION_PUBLISHER__all_false: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatterefternavn}, {fornavns initialer}. ({år}) {titel}: {undertitel}')
    })
})
