import {submitCitation, getCitationType } from './utils'

describe('thesisType', () => {
    const citationType = getCitationType('afhandling')

    // Alle felter udfyldt. Online
    it('renders simple case', () => {
        const data = {
            SECTION_AUTHOR__thesis: {
                fields: [{
                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            // Cannot set SECTION_THESIS_TYPES, so we'll roll with the default.
            SECTION_EDUCATION_AND_INSTITUTION__name__true: {
                FIELD_EDUCATION_AND_INSTITUTION_NAME: '{intstitutionsnavn}',
            },
            SECTION_MATERIAL_ID_AND_DOI: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavns initialer}. ({år}). <i>{titel}: {undertitel}</i> [Bachelorprojekt, {intstitutionsnavn}]. {site navn}. {url}')
    })

    // LIT-134
    it('renders without city', () => {
        const data = {
            SECTION_AUTHOR__thesis: {
                fields: [{
                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            // Cannot set SECTION_THESIS_TYPES, so we'll roll with the default.
            SECTION_EDUCATION_AND_INSTITUTION__name__true: {
                FIELD_EDUCATION_AND_INSTITUTION_NAME: '{intstitutionsnavn}',
            },
            SECTION_MATERIAL_ID_AND_DOI: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavns initialer}. ({år}). <i>{titel}: {undertitel}</i> [Bachelorprojekt, {intstitutionsnavn}]. {site navn}. {url}')
    })

    // Renders without url.
    it('renders without url', () => {
        const data = {
            SECTION_AUTHOR__thesis: {
                fields: [{
                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            // Cannot set SECTION_THESIS_TYPES, so we'll roll with the default.
            SECTION_EDUCATION_AND_INSTITUTION__name__true: {
                FIELD_EDUCATION_AND_INSTITUTION_NAME: '{intstitutionsnavn}',
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavns initialer}. ({år}). <i>{titel}: {undertitel}</i> [Bachelorprojekt]. {intstitutionsnavn}.')
    })

    // LIT-268
    it('renders with multiple authors', () => {
        const data = {
            SECTION_AUTHOR__thesis: {
                fields: [
                    {
                        FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                        FIELD_AUTHOR_LAST_NAME: '{efternavn}'
                    },
                    {
                        FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer2}',
                        FIELD_AUTHOR_LAST_NAME: '{efternavn2}'
                    },
                    {
                        FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer3}',
                        FIELD_AUTHOR_LAST_NAME: '{efternavn3}'
                    },
                ]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            // Cannot set SECTION_THESIS_TYPES, so we'll roll with the default.
            SECTION_EDUCATION_AND_INSTITUTION__name__true: {
                FIELD_EDUCATION_AND_INSTITUTION_NAME: '{intstitutionsnavn}',
            },
            SECTION_MATERIAL_ID_AND_DOI: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavns initialer}., {efternavn2}, {fornavns initialer2}. & {efternavn3}, {fornavns initialer3}. ({år}). <i>{titel}: {undertitel}</i> [Bachelorprojekt, {intstitutionsnavn}]. {site navn}. {url}')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_AUTHOR__thesis: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_MATERIAL_ID_AND_DOI: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            },
            SECTION_EDUCATION_AND_INSTITUTION__name__true: {
                FIELD_EDUCATION_AND_INSTITUTION_NAME: '{intstitutionsnavn}',
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}) {titel}: {undertitel}')
    })
})
