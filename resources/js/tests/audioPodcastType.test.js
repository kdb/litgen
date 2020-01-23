import {submitCitation, getCitationType } from './utils'

describe('audioPodcastType', () => {
    const citationType = getCitationType('podcast')

    // Alle obligatoriske felter:
    it('renders simple case', () => {
        const data = {
            SECTION_HOST: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_NAME_OF_PODCAST: {
                FIELD_NAME_PODCAST: '{titel}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            },
            SECTION_PUBLISHER_PERSONS__name: {
                FIELD_AUTHOR_LAST_NAME: '{publisher navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Vært). (s.d.). {titel} [Audiopodcast]. {publisher navn}. {url}')
    })

    it('renders simple case with date', () => {
        const data = {
            SECTION_HOST: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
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
            },
            SECTION_PUBLISHER_PERSONS__name: {
                FIELD_AUTHOR_LAST_NAME: '{publisher navn}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Vært). ({år}, {dag}. {måned}). {titel} [Audiopodcast]. {publisher navn}. {url}')
    })

    // Alle obligatoriske felter + producer og vært
    it('renders with host and producer', () => {
        const data = {
            SECTION_HOST: {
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
            },
            SECTION_PUBLISHER_PERSONS__name: {
                FIELD_AUTHOR_LAST_NAME: '{publisher navn}'
            }

        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producer efternavn}, {producer fornavnsinitialer}. (Producer) & {efternavn}, {fornavnsinitialer}. (Vært). (s.d.). {titel} [Audiopodcast]. {publisher navn}. {url}')
    })

    // Alle obligatoriske felter + producer + producer er også vært
    it('renders with host and host/producer', () => {
        const data = {
            SECTION_HOST: {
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
                    FIELD_PODCAST_ONLY_PRODUCER: true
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
        expect(citationType.render(citation.data)).toEqual('{producer efternavn}, {producer fornavnsinitialer}. (Producer, Vært) & {efternavn}, {fornavnsinitialer}. (Vært). (s.d.). {titel} [Audiopodcast]. {url}')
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
        expect(citationType.render(citation.data)).toEqual('{producer efternavn}, {producer fornavnsinitialer}. (Producer). (s.d.). {titel} [Audiopodcast]. {url}')
    })

    it('renders with multiple hosts', () => {
        const data = {
            SECTION_HOST: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer2}'
                    }
                ]
            },
            SECTION_NAME_OF_PODCAST: {
                FIELD_NAME_PODCAST: '{titel}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Vært) & {efternavn2}, {fornavnsinitialer2}. (Vært). (s.d.). {titel} [Audiopodcast]. {url}')
    })

    it('renders with host and multiple producers', () => {
        const data = {
            SECTION_HOST: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER_host_false: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{producer efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{producer fornavnsinitialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{producer efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{producer fornavnsinitialer2}'
                    }
                ]
            },
            SECTION_NAME_OF_PODCAST: {
                FIELD_NAME_PODCAST: '{titel}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producer efternavn}, {producer fornavnsinitialer}. (Producer), {producer efternavn2}, {producer fornavnsinitialer2}. (Producer) & {efternavn}, {fornavnsinitialer}. (Vært). (s.d.). {titel} [Audiopodcast]. {url}')
    })

    // LIT-19
    it('renders with multiple host and multiple producers', () => {
        const data = {
            SECTION_HOST__false: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer2}'
                    },
                ]
            },
            SECTION_PRODUCER_host_false: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{producer efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{producer fornavnsinitialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{producer efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{producer fornavnsinitialer2}'
                    }
                ]
            },
            SECTION_NAME_OF_PODCAST: {
                FIELD_NAME_PODCAST: '{titel}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producer efternavn}, {producer fornavnsinitialer}. (Producer), {producer efternavn2}, {producer fornavnsinitialer2}. (Producer), {efternavn}, {fornavnsinitialer}. (Vært) & {efternavn2}, {fornavnsinitialer2}. (Vært). (s.d.). {titel} [Audiopodcast]. {url}')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_HOST: {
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
