
import {submitCitation, getCitationType } from './utils'

describe('musicStreamingType', () => {
    const citationType = getCitationType('musik-streaming')

    // Alle obligatoriske felter udfyldt
    it('renders simple case', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. {sangtitel}. På <i>{titel på album}</i> [Streaming]. Lokaliseret på {url}')
    })

    // Alle obligatoriske felter udfyldt + kunstner:
    it('renders with artist', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_MUSIC_ARTIST: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{kunsterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{kunstnerfornavnsinitialer}'
                }]
            },
            SECTION_MUSIC_YEAR: {
                FIELD_MUSIC_YEAR_COPYRIGHT: '{år for copyright}',
            },
            SECTION_MUSIC_RECORD: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
                FIELD_MUSIC_RECORD_CITY: '{by}',
                FIELD_MUSIC_RECORD_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}). {sangtitel} [Indspillet af {kunstnerfornavnsinitialer}. {kunsterefternavn}]. På <i>{titel på album}</i> [Streaming]. {by}, {land}: {pladeselskabets navn}. Lokaliseret på {url}')
    })

    // LIT-134
    it('renders with optional city/country', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_MUSIC_YEAR: {
                FIELD_MUSIC_YEAR_COPYRIGHT: '{år for copyright}',
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        data.SECTION_MUSIC_RECORD = {
            FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
        }
        let citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}). {sangtitel}. På <i>{titel på album}</i> [Streaming]. {pladeselskabets navn}. Lokaliseret på {url}')

        data.SECTION_MUSIC_RECORD = {
            FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
            FIELD_MUSIC_RECORD_CITY: '{by}',
        }
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}). {sangtitel}. På <i>{titel på album}</i> [Streaming]. {by}: {pladeselskabets navn}. Lokaliseret på {url}')

        data.SECTION_MUSIC_RECORD = {
            FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
            FIELD_MUSIC_RECORD_COUNTRY: '{land}'
        }
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}). {sangtitel}. På <i>{titel på album}</i> [Streaming]. {land}: {pladeselskabets navn}. Lokaliseret på {url}')
    })

    // Alle obligatoriske felter udfyldt + flere kunstnere.
    it('renders with multiple artists', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_MUSIC_ARTIST: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{kunsterefternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{kunstnerfornavnsinitialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{kunsterefternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{kunstnerfornavnsinitialer2}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{kunsterefternavn3}',
                        FIELD_AUTHOR_FIRST_NAME: '{kunstnerfornavnsinitialer3}'
                    }
                ]
            },
            SECTION_MUSIC_YEAR: {
                FIELD_MUSIC_YEAR_COPYRIGHT: '{år for copyright}',
            },
            SECTION_MUSIC_RECORD: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
                FIELD_MUSIC_RECORD_CITY: '{by}',
                FIELD_MUSIC_RECORD_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}). {sangtitel} [Indspillet af {kunstnerfornavnsinitialer}. {kunsterefternavn}, {kunstnerfornavnsinitialer2}. {kunsterefternavn2} & {kunstnerfornavnsinitialer3}. {kunsterefternavn3}]. På <i>{titel på album}</i> [Streaming]. {by}, {land}: {pladeselskabets navn}. Lokaliseret på {url}')
    })

    // Alle obligatoriske felter inklusiv tekstforfatter:
    it('renders with song writer', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_MUSIC_SONG_WRITER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{tekstforfatterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{tekstforfatterfornavnsinitialer}'
                }]
            },
            SECTION_MUSIC_YEAR: {
                FIELD_MUSIC_YEAR_COPYRIGHT: '{år for copyright}',
            },
            SECTION_MUSIC_RECORD: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
                FIELD_MUSIC_RECORD_CITY: '{by}',
                FIELD_MUSIC_RECORD_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{tekstforfatterefternavn}, {tekstforfatterfornavnsinitialer}. (Tekstforfatter) & {komponistefternavn}, {komponistfornavnsinitialer}. (Komponist). ({år for copyright}). {sangtitel}. På <i>{titel på album}</i> [Streaming]. {by}, {land}: {pladeselskabets navn}. Lokaliseret på {url}')
    })

    // Alle obligatoriske felter + “Ukendt komponist”:
    it('renders with unknown composer', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_COMPOSER: {
                checkboxes: {
                    FIELD_MUSIC_COMPOSER_UKNOWN: true
                }
            },
            SECTION_MUSIC_ARTIST: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{kunsterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{kunstnerfornavnsinitialer}'
                }]
            },
            SECTION_MUSIC_YEAR: {
                FIELD_MUSIC_YEAR_COPYRIGHT: '{år for copyright}',
            },
            SECTION_MUSIC_RECORD: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
                FIELD_MUSIC_RECORD_CITY: '{by}',
                FIELD_MUSIC_RECORD_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{sangtitel} [Indspillet af {kunstnerfornavnsinitialer}. {kunsterefternavn}]. ({år for copyright}). På <i>{titel på album}</i> [Streaming]. {by}, {land}: {pladeselskabets navn}. Lokaliseret på {url}')
    })

    // Alle obligatoriske felter + URL
    it('renders with URL', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_MUSIC_RECORD: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
                FIELD_MUSIC_RECORD_CITY: '{by}',
                FIELD_MUSIC_RECORD_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. {sangtitel}. På <i>{titel på album}</i> [Streaming]. {by}, {land}: {pladeselskabets navn}. Lokaliseret på {url}')
    })

    // Alle obligatoriske felter + år for indspilning
    it('renders with recording year', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_MUSIC_YEAR: {
                FIELD_MUSIC_YEAR_COPYRIGHT: '{år for copyright}',
                FIELD_MUSIC_YEAR_RECORDING: '{år for indspilning}'
            },
            SECTION_MUSIC_RECORD: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
                FIELD_MUSIC_RECORD_CITY: '{by}',
                FIELD_MUSIC_RECORD_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}). {sangtitel}. På <i>{titel på album}</i> [Streaming]. {by}, {land}: {pladeselskabets navn}. Lokaliseret på {url} ({år for indspilning})')
    })

    it('renders with all possible fields', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_MUSIC_YEAR: {
                FIELD_MUSIC_YEAR_COPYRIGHT: '{år for copyright}',
                FIELD_MUSIC_YEAR_RECORDING: '{år for indspilning}',
            },
            SECTION_MUSIC_RECORD: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
                FIELD_MUSIC_RECORD_CITY: '{by}',
                FIELD_MUSIC_RECORD_COUNTRY: '{land}'
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}). {sangtitel}. På <i>{titel på album}</i> [Streaming]. {by}, {land}: {pladeselskabets navn}. Lokaliseret på {url} ({år for indspilning})')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_COMPOSER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{komponistefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{komponistfornavnsinitialer}'
                }]
            },
            SECTION_MUSIC_YEAR: {
                FIELD_MUSIC_YEAR_COPYRIGHT: '{år for copyright}',
            },
            SECTION_MATERIAL_ID__url_true: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}) {sangtitel}')
    })
})
