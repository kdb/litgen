
import {submitCitation, getCitationType } from './utils'

describe('reportLiteratureType', () => {
    const citationType = getCitationType('rapport-og-grå-litteratur')

    // Alle obligatoriske felter udfyldt
    it('renders simple case', () => {
        const data = {
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_AUTHOR__alias: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{år}',
            },
            // SECTION_REPORT: {

            // },
            SECTION_PUBLISHER_EDITOR: {
                fields: {
                    FIELD_PUBLISHER_NAME: '{publisher}'
                },
            },
            SECTION_MATERIAL_ID__false: {
                FIELD_URL_OR_DB: '{url}',
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}</i>. {publisher}. {url}')
    })

    it('renders more complex case', () => {
        const data = {
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_AUTHOR__alias: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials2}',
                    }
                ],
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{år}',
                FIELD_DAY: '{dag}',
                FIELD_MONTH: '{måned}'
            },
            SECTION_REPORT: {
                FIELD_REPORT_NUMBER: '{rapport nr}'
            },
            SECTION_PUBLISHER_EDITOR: {
                fields: {
                    FIELD_PUBLISHER_NAME: '{publisher}'
                },
                checkboxes: {
                    FIELD_AUTHOR_AND_PUBLISHER: true
                }
            },
            SECTION_MATERIAL_ID__false: {
                test_toggle: true,
                FIELD_DOI: '{doi}'
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. & {forfatter efternavn2}, {forfatter initials2}. ({år}, {dag}. {måned}). <i>{titel}</i> ({rapport nr}). {doi}')
    })

    it('renders alias and type', () => {
        const data = {
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_AUTHOR__alias: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{ignored}',
                    FIELD_AUTHOR_FIRST_NAME: '{alias}',
                }],
                checkboxes: {
                    FIELD_AUTHOR_ALIAS: true,
                }
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{år}',
            },
            SECTION_REPORT: {
                FIELD_REPORT_TYPE: '{rapport type}'
            },
            SECTION_PUBLISHER_EDITOR: {
                fields: {
                    FIELD_PUBLISHER_NAME: '{publisher}'
                },
            },
            SECTION_MATERIAL_ID__false: {
                FIELD_URL_OR_DB: '{url}',
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{alias}. ({år}). <i>{titel}</i> [{rapport type}]. {publisher}. {url}')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_AUTHOR__alias: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{år}',
            },
            // SECTION_REPORT: {

            // },
            SECTION_PUBLISHER_EDITOR: {
                fields: {
                    FIELD_PUBLISHER_NAME: '{publisher}',
                },
                checkboxes: {
                    FIELD_AUTHOR_AND_PUBLISHER: false
                }
            },
            // SECTION_MATERIAL_ID__false: {
            //     fields: [{
            //         FIELD_URL_OR_DB: '{url}',
            //     }]
            // },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}) {titel}: {undertitel}')
    })
})
