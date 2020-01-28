
import {submitCitation, getCitationType } from './utils'

describe('nodeOnlineType', () => {
    const citationType = getCitationType('node-online')

    // Alle obligatoriske felter udfyldt
    it('renders simple case', () => {
        const data = {
            SECTION_NODE_PIECE: {
                FIELD_NODETYPE: '{nodetype}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: 'http://{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år}). <i>{titel}</i> [{nodetype}]. http://{url}')
    })

    // Alle obligatoriske felter udfyldt + undertitel
    it('renders with undertitle', () => {
        const data = {
            SECTION_NODE_PIECE: {
                FIELD_NODETYPE: '{nodetype}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: 'http://{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år}). <i>{titel}: {undertitel}</i> [{nodetype}]. http://{url}')
    })

    // Alle obligatoriske felter udfyld + ukendt komponist
    it('renders with unknown composer', () => {
        const data = {
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_MUSIC_COMPOSER: {
                checkboxes: {
                    FIELD_MUSIC_COMPOSER_UKNOWN: true
                }
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
            },
            SECTION_PUBLISHER__all_false: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: 'http://{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('<i>{titel}: {undertitel}</i>. ({år}). {by}, {land}: {forlag}. http://{url}')
    })

    // Alle obligatoriske felter udfyldt + originalår
    it('renders with original year', () => {
        const data = {
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_ORIGINAL_YEAR: '{originalår}'
            },
            SECTION_PUBLISHER__all_false: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: 'http://{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år}). <i>{titel}</i>. {by}, {land}: {forlag}. http://{url} (Originalværk udgivet {originalår})')
    })

    // Alle obligatoriske felter udfyldt + Titel på andet sprog + nummer på værk + nodetype + originalår.
    it('renders with all data', () => {
        const data = {
            SECTION_NODE_PIECE: {
                FIELD_NODETYPE: '{nodetype}',
                FIELD_WORK_NUMBER: '{nummer på værk}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'

            },
            SECTION_TITLE_ORIGINAL_LANGUAGE: {
                FIELD_SOURCE_TITLE: '{titel på andet sprog}',
                FIELD_UNDER_TITLE: '{undertitel på andet sprog}'
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_ORIGINAL_YEAR: '{originalår}'
            },
            SECTION_PUBLISHER__all_false: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: 'http://{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år}). <i>{titel}: {undertitel}</i> [{titel på andet sprog}: {undertitel på andet sprog}], {nummer på værk} [{nodetype}]. {by}, {land}: {forlag}. http://{url} (Originalværk udgivet {originalår})')
    })

    // Alle obligatoriske felter udfyldt + Titel på andet sprog + nummer på værk + nodetype + originalår + URL eller databasenavn.
    it('renders with url', () => {
        const data = {
            SECTION_NODE_PIECE: {
                FIELD_NODETYPE: '{nodetype}',
                FIELD_WORK_NUMBER: '{nummer på værk}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'

            },
            SECTION_TITLE_ORIGINAL_LANGUAGE: {
                FIELD_SOURCE_TITLE: '{titel på andet sprog}',
                FIELD_UNDER_TITLE: '{undertitel på andet sprog}'
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_ORIGINAL_YEAR: '{originalår}'
            },
            SECTION_PUBLISHER__all_false: {
                FIELD_PUBLISHER_NAME: '{forlag}',
                FIELD_PUBLISHER_CITY: '{by}',
                FIELD_PUBLISHER_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: 'http://{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år}). <i>{titel}: {undertitel}</i> [{titel på andet sprog}: {undertitel på andet sprog}], {nummer på værk} [{nodetype}]. {by}, {land}: {forlag}. http://{url} (Originalværk udgivet {originalår})')
    })


    it('supplies a sort key', () => {
        const data = {
            SECTION_NODE_PIECE: {
                FIELD_NODETYPE: '{nodetype}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: 'http://{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år}) {titel}')
    })

    it('supplies a sort key when composer unknown', () => {
        const data = {
            SECTION_NODE_PIECE: {
                FIELD_NODETYPE: '{nodetype}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }],
                checkboxes: {
                    FIELD_MUSIC_COMPOSER_UKNOWN: true,
                }
            },
            SECTION_VERSION__releaseyear_orginalyear: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: 'http://{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{titel} ({år})')
    })
})
