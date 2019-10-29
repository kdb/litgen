
import {submitCitation, getCitationType } from './utils'

describe('bookPartType', () => {
    const citationType = getCitationType('del-af-bog')

    // Trykt bog
    it('renders simple case', () => {
        const data = {
            SECTION_PART_TITLE__bookPart: {
                FIELD_PART_TITLE: '{kapitel}'
            },
            SECTION_AUTHOR__bookPart_part: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_PAGE_NR: {
                FIELD_PAGENR_FROM: "{side fra}",
                FIELD_PAGENR_TO: "{side til}"
            },
            SECTION_EDITOR__true: {
                fields: [{
                    FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                    FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                }],
            },
            SECTION_VERSION: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (s. {side fra}-{side til}). {by}, {land}: {forlag}.')
    })

    // LIT-134
    it('renders with optional city and country', () => {
        const data = {
            SECTION_PART_TITLE__bookPart: {
                FIELD_PART_TITLE: '{kapitel}'
            },
            SECTION_AUTHOR__bookPart_part: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_PAGE_NR: {
                FIELD_PAGENR_FROM: "{side fra}",
                FIELD_PAGENR_TO: "{side til}"
            },
            SECTION_EDITOR__true: {
                fields: [{
                    FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                    FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                }],
            },
            SECTION_VERSION: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        let citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (s. {side fra}-{side til}). {forlag}.')

        data.SECTION_PUBLISHER = {
            FIELD_PUBLISHER_NAME: '{forlag}',
            FIELD_PUBLISHER_COUNTRY: '{land}'
        }
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (s. {side fra}-{side til}). {land}: {forlag}.')

        data.SECTION_PUBLISHER = {
            FIELD_PUBLISHER_NAME: '{forlag}',
            FIELD_PUBLISHER_CITY: '{by}',
        }
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (s. {side fra}-{side til}). {by}: {forlag}.')
    })

    // Ved flere forfattere og redaktører.
    it('renders handles multiple authors and editors', () => {
        const data = {
            SECTION_PART_TITLE__bookPart: {
                FIELD_PART_TITLE: '{kapitel}'
            },
            SECTION_AUTHOR__bookPart_part: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter2 efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter2 initials}',
                    }

                ],
            },
            SECTION_PAGE_NR: {
                FIELD_PAGENR_FROM: "{side fra}",
                FIELD_PAGENR_TO: "{side til}"
            },
            SECTION_EDITOR__true: {
                fields: [
                    {
                        FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                        FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                    },
                    {
                        FIELD_EDITOR_LAST_NAME: '{redaktør2 efternavn}',
                        FIELD_EDITOR_FIRST_NAME: '{redaktør2 initials}',
                    }
                ],
            },
            SECTION_VERSION: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. & {forfatter2 efternavn}, {forfatter2 initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} & {redaktør2 initials}. {redaktør2 efternavn} (Red.), <i>{titel}</i> (s. {side fra}-{side til}). {by}, {land}: {forlag}.')
    })

    // Ved ukendt forfatter til del
    it('renders unknown author', () => {
        const data = {
            SECTION_PART_TITLE__bookPart: {
                FIELD_PART_TITLE: '{kapitel}'
            },
            SECTION_AUTHOR__bookPart_part: {
                checkboxes: {
                    FIELD_AUTHOR_UNKNOWN_PART: true
                }
            },
            SECTION_PAGE_NR: {
                FIELD_PAGENR_FROM: "{side fra}",
                FIELD_PAGENR_TO: "{side til}"
            },
            SECTION_EDITOR__true: {
                fields: [{
                    FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                    FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                }],
            },
            SECTION_VERSION: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{kapitel}. ({år}). I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (s. {side fra}-{side til}). {by}, {land}: {forlag}.')
    })

    // Ved anonyn forfatter til del
    it('renders anonymous author', () => {
        const data = {
            SECTION_PART_TITLE__bookPart: {
                FIELD_PART_TITLE: '{kapitel}'
            },
            SECTION_AUTHOR__bookPart_part: {
                checkboxes: {
                    FIELD_AUTHOR_ANONYMOUS_PART: true
                }
            },
            SECTION_PAGE_NR: {
                FIELD_PAGENR_FROM: "{side fra}",
                FIELD_PAGENR_TO: "{side til}"
            },
            SECTION_EDITOR__true: {
                fields: [{
                    FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                    FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                }],
            },
            SECTION_VERSION: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('Anonym. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> ({udgave}. udg., s. {side fra}-{side til}). {by}, {land}: {forlag}.')
    })

    it('renders with original year', () => {
        const data = {
            SECTION_PART_TITLE__bookPart: {
                FIELD_PART_TITLE: '{kapitel}'
            },
            SECTION_AUTHOR__bookPart_part: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_PAGE_NR: {
                FIELD_PAGENR_FROM: "{side fra}",
                FIELD_PAGENR_TO: "{side til}"
            },
            SECTION_EDITOR__true: {
                fields: [{
                    FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                    FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                }],
            },
            SECTION_VERSION: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_ORIGINAL_YEAR: '{originalår}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (s. {side fra}-{side til}). {by}, {land}: {forlag}. (Originalværk udgivet {originalår})')
    })

    it('renders edition information', () => {
        const data = {
            SECTION_PART_TITLE__bookPart: {
                FIELD_PART_TITLE: '{kapitel}'
            },
            SECTION_AUTHOR__bookPart_part: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_PAGE_NR: {
                FIELD_PAGENR_FROM: "{side fra}",
                FIELD_PAGENR_TO: "{side til}"
            },
            SECTION_EDITOR__true: {
                fields: [{
                    FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                    FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                }],
            },
            SECTION_VERSION: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_ORIGINAL_YEAR: '{originalår}',
                FIELD_PUBLICATION_EDITION: '2',
                FIELD_PUBLICATION_SERIE: '3'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (2. udg., Bd. 3, s. {side fra}-{side til}). {by}, {land}: {forlag}. (Originalværk udgivet {originalår})')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_PART_TITLE__bookPart: {
                FIELD_PART_TITLE: '{kapitel}'
            },
            SECTION_AUTHOR__bookPart_part: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_EDITOR__true: {
                fields: [{
                    FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                    FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                }],
            },
            SECTION_PAGE_NR: {
                FIELD_PAGENR_FROM: "{side fra}",
                FIELD_PAGENR_TO: "{side til}"
            },
            SECTION_VERSION: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}) {kapitel}')
    })
})
