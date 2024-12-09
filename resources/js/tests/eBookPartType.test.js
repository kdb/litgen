
import { submitCitation, getCitationType } from './utils'

describe('eBookPartType', () => {
    const citationType = getCitationType('del-af-bog-ebog-eller-online')

    // E-bog/online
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (s. {side fra}-{side til}). {forlag}. http://{url}')
    })

    // E-bog/online, DOI
    it('renders with doi', () => {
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
            SECTION_MATERIAL_ID: {
                test_toggle: true,
                FIELD_DOI: '{doi}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (s. {side fra}-{side til}). {forlag}. {doi}')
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. & {forfatter2 efternavn}, {forfatter2 initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} & {redaktør2 initials}. {redaktør2 efternavn} (Red.), <i>{titel}</i> (s. {side fra}-{side til}). {forlag}. http://{url}')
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{kapitel}. ({år}). I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (s. {side fra}-{side til}). {forlag}. http://{url}')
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
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('Anonym. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (s. {side fra}-{side til}). {forlag}. http://{url}')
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
                FIELD_PUBLICATION_EDITION: '{udgave}',
                FIELD_ORIGINAL_YEAR: '{originalår}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> ({udgave}. udg., s. {side fra}-{side til}). {forlag}. http://{url} (Originalværk udgivet {originalår})')
    })

    // LIT-266
    it('renders handles no to page', () => {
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
                FIELD_PAGENR_TO: ""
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (s. {side fra}). {forlag}. http://{url}')
    })

    // LIT-266
    it('renders handles no from page', () => {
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
                FIELD_PAGENR_FROM: "",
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i> (s. {side til}). {forlag}. http://{url}')
    })

    // LIT-277
    it('renders handles no page', () => {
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
                FIELD_PAGENR_FROM: "",
                FIELD_PAGENR_TO: ""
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }


        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). {kapitel}. I: {redaktør initials}. {redaktør efternavn} (Red.), <i>{titel}</i>. {forlag}. http://{url}')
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}) {kapitel}')
    })

    it('supplies a sort key when author unknown', () => {
        const data = {
            SECTION_PART_TITLE__bookPart: {
                FIELD_PART_TITLE: '{kapitel}'
            },
            SECTION_AUTHOR__bookPart_part: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
                checkboxes: {
                    FIELD_AUTHOR_UNKNOWN_PART: true
                }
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{kapitel} ({år})')
    })
})
