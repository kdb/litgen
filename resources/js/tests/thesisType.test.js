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
            SECTION_EDUCATION_AND_INSTITUTION: {
                FIELD_EDUCATION_AND_INSTITUTION_NAME: '{intstitutionsnavn}',
                FIELD_EDUCATION_AND_INSTITUTION_CITY: '{by}'
            },
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavns initialer}. ({år}). <i>{titel}: {undertitel}</i> (Bachelorprojekt). {intstitutionsnavn}, {by}. Lokaliseret på http://{url}')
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
            SECTION_EDUCATION_AND_INSTITUTION: {
                FIELD_EDUCATION_AND_INSTITUTION_NAME: '{intstitutionsnavn}',
            },
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: 'http://{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavns initialer}. ({år}). <i>{titel}: {undertitel}</i> (Bachelorprojekt). {intstitutionsnavn}. Lokaliseret på http://{url}')
    })

    // Alle felter udfyldt. DOI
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
            SECTION_EDUCATION_AND_INSTITUTION: {
                FIELD_EDUCATION_AND_INSTITUTION_NAME: '{intstitutionsnavn}',
                FIELD_EDUCATION_AND_INSTITUTION_CITY: '{by}'
            },
            SECTION_MATERIAL_ID: {
                test_toggle: true,
                FIELD_DOI: '{doi}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavns initialer}. ({år}). <i>{titel}: {undertitel}</i> (Bachelorprojekt). {intstitutionsnavn}, {by}. doi:{doi}')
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
            SECTION_MATERIAL_ID: {
                test_toggle: true,
                FIELD_DOI: '{doi}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}) {titel}: {undertitel}')
    })
})
