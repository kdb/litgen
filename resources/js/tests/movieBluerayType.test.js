import {submitCitation, getCitationType } from './utils'

describe.skip('movieBlurayType', () => {
    const citationType = getCitationType('film-bluray')

    it('renders simple case', () => {
        const data = {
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
            SECTION_MOVIE_PRODUCTION: {
                FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
                FIELD_MOVIE_PRODUCTION_CITY: '{by}',
                FIELD_MOVIE_PRODUCTION_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_false: {
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
            }

        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer) & {instruktørs efternavn}, {instruktørs initialer}. (Instruktør). ({år}). <i>{titel}: {undertitel}</i> [Blu-ray]. {by}, {land}: {filmselskab}.')
    })

    // LIT-134
    it('renders with optional city/country', () => {
        const data = {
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

        data.SECTION_MOVIE_PRODUCTION = {
            FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
        }
        let citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer) & {instruktørs efternavn}, {instruktørs initialer}. (Instruktør). ({år}). <i>{titel}: {undertitel}</i> [Blu-ray]. {filmselskab}.')

        data.SECTION_MOVIE_PRODUCTION = {
            FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
            FIELD_MOVIE_PRODUCTION_COUNTRY: '{land}'
        }
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer) & {instruktørs efternavn}, {instruktørs initialer}. (Instruktør). ({år}). <i>{titel}: {undertitel}</i> [Blu-ray]. {land}: {filmselskab}.')

        data.SECTION_MOVIE_PRODUCTION = {
            FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
            FIELD_MOVIE_PRODUCTION_CITY: '{by}',
        }
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer) & {instruktørs efternavn}, {instruktørs initialer}. (Instruktør). ({år}). <i>{titel}: {undertitel}</i> [Blu-ray]. {by}: {filmselskab}.')
    })

    it('renders handles instructor and producer being the same', () => {
        const data = {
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
            SECTION_MOVIE_PRODUCTION: {
                FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
                FIELD_MOVIE_PRODUCTION_CITY: '{by}',
                FIELD_MOVIE_PRODUCTION_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_false: {
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
            }

        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{producers efternavn}, {producers initialer}. (Producer, Instruktør). ({år}). <i>{titel}: {undertitel}</i> [Blu-ray]. {by}, {land}: {filmselskab}.')
    })

    it('supplies a sort key', () => {
        const data = {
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
            SECTION_MOVIE_PRODUCTION: {
                FIELD_MOVIE_PRODUCTION_NAME: '{filmselskab}',
                FIELD_MOVIE_PRODUCTION_CITY: '{by}',
                FIELD_MOVIE_PRODUCTION_COUNTRY: '{land}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{producers efternavn}, {producers initialer}. ({år}) {titel}: {undertitel}')
    })
})
