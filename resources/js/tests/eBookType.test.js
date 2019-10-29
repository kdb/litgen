
import {submitCitation, getCitationType } from './utils'

describe('eBookType', () => {
    const citationType = getCitationType('ebog-eller-online')

    // E-bog/online med doi nr.
    it('renders with doi', () => {
        const data = {
            SECTION_AUTHOR__eBook: {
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
            SECTION_VERSION: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_MATERIAL_ID: {
                test_toggle: true,
                FIELD_DOI: '{doi}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. & {forfatter2 efternavn}, {forfatter2 initials}. ({år}). <i>{titel}</i>. doi:{doi}')
    })

    // E-bog/online med URL
    it('renders with url', () => {
        const data = {
            SECTION_AUTHOR__eBook: {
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
            SECTION_VERSION: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. & {forfatter2 efternavn}, {forfatter2 initials}. ({år}). <i>{titel}</i>. Lokaliseret på http://{url}')
    })

    // E-bog/online fra en biblioteksdatabase med en forfatter.
    it('renders with database name', () => {
        const data = {
            SECTION_AUTHOR__eBook: {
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
            SECTION_VERSION: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{databasenavn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. & {forfatter2 efternavn}, {forfatter2 initials}. ({år}). <i>{titel}</i>. Lokaliseret på {databasenavn}')
    })

    // LIT-102
    it('renders original year', () => {
        const data = {
            SECTION_AUTHOR__eBook: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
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
                FIELD_URL_OR_DB: '{databasenavn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}</i>. Lokaliseret på {databasenavn} (Originalværk udgivet {originalår})')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_AUTHOR__eBook: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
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
                FIELD_URL_OR_DB: '{databasenavn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}) {titel}: {undertitel}')
    })
})
