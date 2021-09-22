import {submitCitation, getCitationType } from './utils'

describe('websiteInterviewType', () => {
    const citationType = getCitationType('webside-interview')

    // Alle obligatoriske felter:
    it('renders simple case', () => {
        const data = {
            SECTION_ABOUT_INTERVIEW: {
                FIELD_INTERVIEW: '{beskrivelse}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                }]
            },
            SECTION_PUBLICATION_DATE: {
                FIELD_YEAR: '{pub år}',
                FIELD_MONTH: '{pub måned}',
                FIELD_DAY: '{pub dag}'
            },
            SECTION_LOCALIZATION_DATE: {},
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavns initialer}. ({pub år}, {pub dag}. {pub måned}). <i>{titel}</i> [{beskrivelse}]. {site navn}. {url}')
    })

    // LIT-265
    it('renders with author alias', () => {
        const data = {
            SECTION_ABOUT_INTERVIEW: {
                FIELD_INTERVIEW: '{beskrivelse}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{ignored}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias}',
                    },
                ],
                checkboxes: {
                    FIELD_AUTHOR_ALIAS: true,
                }
            },
            SECTION_PUBLICATION_DATE: {
                FIELD_YEAR: '{pub år}',
                FIELD_MONTH: '{pub måned}',
                FIELD_DAY: '{pub dag}'
            },
            SECTION_LOCALIZATION_DATE: {},
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{alias}. ({pub år}, {pub dag}. {pub måned}). <i>{titel}</i> [{beskrivelse}]. {site navn}. {url}')
    })

    // LIT-265
    it('renders with multiple author aliases', () => {
        const data = {
            SECTION_ABOUT_INTERVIEW: {
                FIELD_INTERVIEW: '{beskrivelse}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{ignored}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{ignored}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias2}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{ignored}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias3}',
                    },
                ],
                checkboxes: {
                    FIELD_AUTHOR_ALIAS: true,
                }
            },
            SECTION_PUBLICATION_DATE: {
                FIELD_YEAR: '{pub år}',
                FIELD_MONTH: '{pub måned}',
                FIELD_DAY: '{pub dag}'
            },
            SECTION_LOCALIZATION_DATE: {},
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{alias}, {alias2} & {alias3}. ({pub år}, {pub dag}. {pub måned}). <i>{titel}</i> [{beskrivelse}]. {site navn}. {url}')
    })

    // Uden dato, men derudover alle andre felter.
    it('renders without date', () => {
        const data = {
            SECTION_ABOUT_INTERVIEW: {
                FIELD_INTERVIEW: '{beskrivelse}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                }]
            },
            SECTION_PUBLICATION_DATE: {},
            SECTION_LOCALIZATION_DATE: {},
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavns initialer}. (s.d.). <i>{titel}</i> [{beskrivelse}]. {site navn}. {url}')
    })

    // Uden forfatter, men derudover alle andre felter.
    it('renders without author', () => {
        const data = {
            SECTION_ABOUT_INTERVIEW: {
                FIELD_INTERVIEW: '{beskrivelse}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{}',
                    FIELD_AUTHOR_FIRST_NAME: '{}',
                }],
                checkboxes: {
                    FIELD_AUTHOR_UNKNOWN: true
                }
            },
            SECTION_PUBLICATION_DATE: {
                FIELD_YEAR: '{pub år}',
                FIELD_MONTH: '{pub måned}',
                FIELD_DAY: '{pub dag}'
            },
            SECTION_LOCALIZATION_DATE: {},
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('<i>{titel}</i> [{beskrivelse}]. ({pub år}, {pub dag}. {pub måned}). {site navn}. {url}')
    })

    // Med angivelse af “Lokaliseringsdato”
    it('renders with access date', () => {
        const data = {
            SECTION_ABOUT_INTERVIEW: {
                FIELD_INTERVIEW: '{beskrivelse}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavns initialer}',
                }]
            },
            SECTION_PUBLICATION_DATE: {
                FIELD_YEAR: '{pub år}',
                FIELD_MONTH: '{pub måned}',
                FIELD_DAY: '{pub dag}'
            },
            SECTION_LOCALIZATION_DATE: {
                FIELD_YEAR: '{access år}',
                FIELD_MONTH: '{access måned}',
                FIELD_DAY: '{access dag}'
            },
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavns initialer}. ({pub år}, {pub dag}. {pub måned}). <i>{titel}</i> [{beskrivelse}]. {site navn}. Lokaliseret den {access dag}. {access måned} {access år} på {url}')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_ABOUT_INTERVIEW: {
                FIELD_INTERVIEW: '{beskrivelse}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}',
                }]
            },
            SECTION_PUBLICATION_DATE: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_LOCALIZATION_DATE: {},
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. ({år}) {titel}')
    })

    it('supplies a sort key when no author', () => {
        const data = {
            SECTION_ABOUT_INTERVIEW: {
                FIELD_INTERVIEW: '{beskrivelse}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}',
                }],
                checkboxes: {
                    FIELD_AUTHOR_UNKNOWN: true
                }
            },
            SECTION_PUBLICATION_DATE: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_LOCALIZATION_DATE: {},
            SECTION_MATERIAL_ID__all_true: {
                FIELD_URL_OR_DB: '{url}',
                FIELD_NAME_OF_SITE: '{site navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{titel} ({år})')
    })
})
