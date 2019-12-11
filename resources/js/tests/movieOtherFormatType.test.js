import {submitCitation, getCitationType } from './utils'

describe.skip('movieOtherFormatType', () => {
    const citationType = getCitationType('film-andet-format')

    it('renders simple case', () => {
        const data = {
            SECTION_DESCRIBE_FORMAT: {
                FIELD_DESCRIBE_FORMAT: '{format}'
            },
            SECTION_TITLE__movie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_SERIE_TITLE: '{undertitel}',
            },
            SECTION_INSTRUCTOR__with_checkbox: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{instruktørs efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{instruktørs initialer}'
                }]
            },
            SECTION_PRODUCER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producers efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producers initialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_MOVIE_PRODUCTION__name__false: {
                FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
            },
            SECTION_MATERIAL_ID__url_false: {
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
            }

        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer) & {instruktørs efternavn}, {instruktørs initialer}. (Instruktør). ({år}). <i>{titel}: {undertitel}</i> [{format}]. {filmselskab}.')
    })

    // LIT-134
    it('renders with optional city/country', () => {
        const data = {
            SECTION_DESCRIBE_FORMAT: {
                FIELD_DESCRIBE_FORMAT: '{format}'
            },
            SECTION_TITLE__movie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_SERIE_TITLE: '{undertitel}',
            },
            SECTION_INSTRUCTOR__with_checkbox: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{instruktørs efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{instruktørs initialer}'
                }]
            },
            SECTION_PRODUCER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producers efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producers initialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
        }

        data.SECTION_MOVIE_PRODUCTION__name__false = {
            FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
        }
        let citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer) & {instruktørs efternavn}, {instruktørs initialer}. (Instruktør). ({år}). <i>{titel}: {undertitel}</i> [{format}]. {filmselskab}.')

        data.SECTION_MOVIE_PRODUCTION__name__false = {
            FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
        }
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer) & {instruktørs efternavn}, {instruktørs initialer}. (Instruktør). ({år}). <i>{titel}: {undertitel}</i> [{format}]. {land}: {filmselskab}.')

        data.SECTION_MOVIE_PRODUCTION__name__false = {
            FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
        }
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer) & {instruktørs efternavn}, {instruktørs initialer}. (Instruktør). ({år}). <i>{titel}: {undertitel}</i> [{format}]. {by}: {filmselskab}.')
    })

    it('renders handles instructor and producer being the same', () => {
        const data = {
            SECTION_DESCRIBE_FORMAT: {
                FIELD_DESCRIBE_FORMAT: '{format}'
            },
            SECTION_TITLE__movie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_SERIE_TITLE: '{undertitel}',
            },
            SECTION_INSTRUCTOR__with_checkbox: {
                checkboxes: {
                    FIELD_MOVIE_INSTRUCTOR_IS_PRODUCER: true
                }
            },
            SECTION_PRODUCER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producers efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producers initialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_MOVIE_PRODUCTION__name__false: {
                FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
            },
            SECTION_MATERIAL_ID__url_false: {
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
            }

        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer, Instruktør). ({år}). <i>{titel}: {undertitel}</i> [{format}]. {filmselskab}.')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_DESCRIBE_FORMAT: {
                FIELD_DESCRIBE_FORMAT: '{format}'
            },
            SECTION_INSTRUCTOR__with_checkbox: {
                checkboxes: {
                    FIELD_MOVIE_INSTRUCTOR_IS_PRODUCER: true
                }
            },
            SECTION_PRODUCER: {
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
            SECTION_MOVIE_PRODUCTION__name__false: {
                FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{producers efternavn}, {producers initialer}. ({år}) {titel}: {undertitel}')
    })
})
