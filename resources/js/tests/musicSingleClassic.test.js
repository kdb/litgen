
import {submitCitation, getCitationType } from './utils'

describe('musicSingleClassic', () => {
    const citationType = getCitationType('musik-klassisk-enkelt-nummer')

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
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. {sangtitel} [Nummer]. På <i>{titel på album}</i>.')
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
            SECTION_MUSIC_RECORD__name__false: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}). {sangtitel} [Nummer indspillet af {kunstnerfornavnsinitialer}. {kunsterefternavn}]. På <i>{titel på album}</i>. {pladeselskabets navn}.')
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
            SECTION_MUSIC_RECORD__name__false: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}). {sangtitel} [Nummer indspillet af {kunstnerfornavnsinitialer}. {kunsterefternavn}, {kunstnerfornavnsinitialer2}. {kunsterefternavn2} & {kunstnerfornavnsinitialer3}. {kunsterefternavn3}]. På <i>{titel på album}</i>. {pladeselskabets navn}. {url}')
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
            SECTION_MUSIC_RECORD__name__false: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{sangtitel} [Nummer indspillet af {kunstnerfornavnsinitialer}. {kunsterefternavn}]. ({år for copyright}). På <i>{titel på album}</i>. {pladeselskabets navn}. {url}')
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
            SECTION_MUSIC_RECORD__name__false: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. {sangtitel} [Nummer]. På <i>{titel på album}</i>. {pladeselskabets navn}. {url}')
    })

    it('renders with original year', () => {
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
                FIELD_ORIGINAL_YEAR: '{originalår}',
            },
            SECTION_MUSIC_RECORD__name__false: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}). {sangtitel} [Nummer]. På <i>{titel på album}</i>. {pladeselskabets navn}. {url} (Originalværk udgivet {originalår})')
    })

    // LIT-226
    it('renders artist alias', () => {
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
                    FIELD_AUTHOR_LAST_NAME: '{ignored}',
                    FIELD_AUTHOR_FIRST_NAME: '{alias}'
                }],
                checkboxes: {
                    FIELD_AUTHOR_ALIAS: true
                }
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. {sangtitel} [Nummer indspillet af {alias}]. På <i>{titel på album}</i>.')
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
                FIELD_ORIGINAL_YEAR: '{originalår}',
            },
            SECTION_MUSIC_RECORD__name__false: {
                FIELD_MUSIC_RECORD_NAME: '{pladeselskabets navn}',
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}). {sangtitel} [Nummer]. På <i>{titel på album}</i>. {pladeselskabets navn}. {url} (Originalværk udgivet {originalår})')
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
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{komponistefternavn}, {komponistfornavnsinitialer}. ({år for copyright}) {sangtitel}')
    })

    it('supplies a sort key when no composer', () => {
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
            SECTION_MUSIC_YEAR: {
                FIELD_MUSIC_YEAR_COPYRIGHT: '{år for copyright}',
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{sangtitel} ({år for copyright})')
    })
})
