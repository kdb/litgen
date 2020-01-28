import {submitCitation, getCitationType } from './utils'

describe('visualChildrenBookType', () => {
    const citationType = getCitationType('børnebilledbog')

    // Alle obligatoriske felter udfyldt
    it('renders simple case', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer2}'
                    }
                ]
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_EDITION: '{udgave}',
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_ORIGINAL_YEAR: '{originalår}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {fornavns initialer}. & {forfatter efternavn2}, {fornavns initialer2}. ({år}). <i>{titel}: {undertitel}</i> ({udgave}. udg.). {forlag}. (Originalværk udgivet {originalår})')
    })

    // LIT-112
    it('renders without original year', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer2}'
                    }
                ]
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_EDITION: '{udgave}',
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {fornavns initialer}. & {forfatter efternavn2}, {fornavns initialer2}. ({år}). <i>{titel}: {undertitel}</i> ({udgave}. udg.). {forlag}.')
    })

    // LIT-244
    it('renders with url', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer2}'
                    }
                ]
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_EDITION: '{udgave}',
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_ORIGINAL_YEAR: '{originalår}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {fornavns initialer}. & {forfatter efternavn2}, {fornavns initialer2}. ({år}). <i>{titel}: {undertitel}</i> ({udgave}. udg.). {forlag}. (Originalværk udgivet {originalår}). {url}')
    })


    it('supplies a sort key', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}'
                }]
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_EDITION: '{udgave}',
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatterefternavn}, {fornavns initialer}. ({år}) {titel}: {undertitel}')
    })

    it('supplies a sort key when author unknown', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}'
                }],
                checkboxes: {
                    FIELD_AUTHOR_UNKNOWN: true
                }
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_EDITION: '{udgave}',
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{titel}: {undertitel} ({år})')
    })
})
