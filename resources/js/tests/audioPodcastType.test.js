import {submitCitation, getCitationType } from './utils'

describe('audioPodcastType', () => {
    const citationType = getCitationType('podcast')

    // Alle obligatoriske felter:
    it('renders simple case', () => {
        const data = {
            SECTION_NAME_OF_PODCAST: {
                FIELD_NAME_PODCAST: '{titel}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{titel} [Audio podcast]. (s.d.). Lokaliseret på {url}')
    })

    it('renders simple case with date', () => {
        const data = {
            SECTION_NAME_OF_PODCAST: {
                FIELD_NAME_PODCAST: '{titel}'
            },
            SECTION_RELEASE_DATE: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{titel} [Audio podcast]. ({år}, {dag}. {måned}). Lokaliseret på {url}')
    })

    // Alle obligatoriske felter + vært
    it('renders with host and date', () => {
        const data = {
            SECTION_HOST__false: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_RELEASE_DATE: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_NAME_OF_PODCAST: {
                FIELD_NAME_PODCAST: '{titel}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Vært). ({år}, {dag}. {måned}). {titel} [Audio podcast]. Lokaliseret på {url}')
    })

    // Alle obligatoriske felter + producer og vært
    it('renders with host and producer', () => {
        const data = {
            SECTION_HOST__false: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER_host_false: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producer efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producer fornavnsinitialer}'
                }]
            },
            SECTION_NAME_OF_PODCAST: {
                FIELD_NAME_PODCAST: '{titel}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producer efternavn}, {producer fornavnsinitialer}. (Producer) & {efternavn}, {fornavnsinitialer}. (Vært). (s.d.). {titel} [Audio podcast]. Lokaliseret på {url}')
    })

    // Alle obligatoriske felter + producer + producer er også vært
    it('renders with host and host/producer', () => {
        const data = {
            SECTION_HOST__false: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER_host_false: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producer efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producer fornavnsinitialer}'
                }],
                checkboxes: {
                    FIELD_PODCAST_PRODUCER_IS_HOST: true
                }
            },
            SECTION_NAME_OF_PODCAST: {
                FIELD_NAME_PODCAST: '{titel}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producer efternavn}, {producer fornavnsinitialer}. (Producer, Vært) & {efternavn}, {fornavnsinitialer}. (Vært). (s.d.). {titel} [Audio podcast]. Lokaliseret på {url}')
    })

    it('renders with producer and no host', () => {
        const data = {
            SECTION_PRODUCER_host_false: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producer efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producer fornavnsinitialer}'
                }],
            },
            SECTION_NAME_OF_PODCAST: {
                FIELD_NAME_PODCAST: '{titel}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producer efternavn}, {producer fornavnsinitialer}. (Producer). (s.d.). {titel} [Audio podcast]. Lokaliseret på {url}')
    })


    it('supplies a sort key', () => {
        const data = {
            SECTION_HOST__false: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_RELEASE_DATE: {
                FIELD_YEAR: '{år}',
                FIELD_MONTH: '{måned}',
                FIELD_DAY: '{dag}'
            },
            SECTION_NAME_OF_PODCAST: {
                FIELD_NAME_PODCAST: '{titel}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. ({år}) {titel}')
    })
})
