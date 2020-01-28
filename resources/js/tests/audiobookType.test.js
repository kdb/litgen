import {submitCitation, getCitationType } from './utils'

describe('audiobookType', () => {
    const citationType = getCitationType('lydbog')

    // Alle obligatoriske felter udfyldt
    it('renders simple case', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{

                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}'
                }]
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name__false: {
                FIELD_PUBLISHER_NAME: '{forlag}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavns initialer}. ({år}). <i>{titel}: {undertitel}</i> [Lydbog]. {forlag}. {url}')
    })

    it('renders original year', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{

                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}'
                }]
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_ORIGINAL_YEAR: '{originalår}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name__false: {
                FIELD_PUBLISHER_NAME: '{forlag}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavns initialer}. ({år}). <i>{titel}: {undertitel}</i> [Lydbog]. {forlag}. {url} (Originalværk udgivet {originalår})')
    })

    it('renders without url', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{

                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}'
                }]
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name__false: {
                FIELD_PUBLISHER_NAME: '{forlag}'
            },
            SECTION_MATERIAL_ID__url_false: {
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavns initialer}. ({år}). <i>{titel}: {undertitel}</i> [Lydbog]. {forlag}.')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{

                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}'
                }]
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatterefternavn}, {fornavns initialer}. ({år}) {titel}: {undertitel}')
    })

    it('supplies a sort when no author', () => {
        let data = {
            SECTION_AUTHOR__all_true: {
                fields: [{

                    FIELD_AUTHOR_FIRST_NAME: '{ignored}',
                    FIELD_AUTHOR_LAST_NAME: '{ignored}'
                }],
                checkboxes: {
                    FIELD_AUTHOR_EDITOR: true,
                }
            },
            SECTION_EDITOR: {
                fields: [{
                    FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                    FIELD_EDITOR_FIRST_NAME: '{redaktør initialer}',
                }]
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        let citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{titel}: {undertitel} ({år})')

        data.SECTION_AUTHOR__all_true.checkboxes = {
            FIELD_AUTHOR_UNKNOWN: true
        }

        citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{titel}: {undertitel} ({år})')
    })
})
