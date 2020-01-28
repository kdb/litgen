import {submitCitation, getCitationType } from './utils'

describe('movieType', () => {
    const citationType = getCitationType('film')

    it('renders simple case', () => {
        const data = {
            SECTION_TITLE__movie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_SERIE_TITLE: '{undertitel}',
            },
            SECTION_INSTRUCTOR__unknown: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{instruktørs efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{instruktørs initialer}'
                }]
            },
            SECTION_PRODUCER__false: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producers efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producers initialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
            }

        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer) & {instruktørs efternavn}, {instruktørs initialer}. (Instruktør). ({år}). <i>{titel}: {undertitel}</i> [Film]. {url}')
    })

    // LIT-220
    it('renders without optional producer', () => {
        const data = {
            SECTION_TITLE__movie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_SERIE_TITLE: '{undertitel}',
            },
            SECTION_INSTRUCTOR__unknown: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{instruktørs efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{instruktørs initialer}'
                }],
            },
            SECTION_PRODUCER__false: {
                fields: []
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        data.SECTION_MOVIE_PRODUCTION__name__false = {
            FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
        }
        let citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{instruktørs efternavn}, {instruktørs initialer}. (Instruktør). ({år}). <i>{titel}: {undertitel}</i> [Film]. {filmselskab}. {url}')
    })

    // LIT-199
    it('renders withmultiple producers/instructors', () => {
        const data = {
            SECTION_TITLE__movie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_SERIE_TITLE: '{undertitel}',
            },
            SECTION_INSTRUCTOR__unknown: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{instruktørs efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{instruktørs initialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{instruktørs efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{instruktørs initialer2}'
                    },
                ]
            },
            SECTION_PRODUCER__false: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{producers efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{producers initialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{producers efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{producers initialer2}'
                    },
                ]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
            }

        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer), {producers efternavn2}, {producers initialer2}. (Producer), {instruktørs efternavn}, {instruktørs initialer}. (Instruktør) & {instruktørs efternavn2}, {instruktørs initialer2}. (Instruktør). ({år}). <i>{titel}: {undertitel}</i> [Film]. {url}')
    })

    // LIT-263
    it('renders simple case', () => {
        const data = {
            SECTION_TITLE__movie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_SERIE_TITLE: '{undertitel}',
            },
            SECTION_INSTRUCTOR__unknown: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{ignored}',
                    FIELD_AUTHOR_FIRST_NAME: '{ignored}'
                }],
                checkboxes: {
                    FIELD_MOVIE_INSTRUCTOR_UNKNOWN: true,
                }
            },
            SECTION_PRODUCER__false: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producers efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producers initialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
            }

        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer). ({år}). <i>{titel}: {undertitel}</i> [Film]. {url}')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_INSTRUCTOR__unknown: {
                checkboxes: {
                    FIELD_MOVIE_INSTRUCTOR_UNKNOWN: true
                }
            },
            SECTION_PRODUCER__false: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producers efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producers initialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE__movie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_SERIE_TITLE: '{undertitel}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{producers efternavn}, {producers initialer}. ({år}) {titel}: {undertitel}')
    })

    it('supplies a sort key when instructor is primary', () => {
        const data = {
            SECTION_INSTRUCTOR__unknown: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{instruktørs efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{instruktørs initialer}'
                }],
            },
            SECTION_PRODUCER__false: {
                fields: []
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_TITLE__movie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_SERIE_TITLE: '{undertitel}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{instruktørs efternavn}, {instruktørs initialer}. ({år}) {titel}: {undertitel}')
    })
})
