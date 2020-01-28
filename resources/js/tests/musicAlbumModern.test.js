
import {submitCitation, getCitationType } from './utils'

describe('musicAlbumModern', () => {
    const citationType = getCitationType('musik-moderne-helt-album')

    // Alle obligatoriske felter udfyldt
    it('renders simple case', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_ARTIST__true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{kunstner efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{kunstner fornavnsinitialer}'
                }]
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{kunstner efternavn}, {kunstner fornavnsinitialer}. <i>{titel på album}</i> [Album].')
    })

    // Alle obligatoriske felter udfyldt + flere kunstnere.
    it('renders with multiple artists', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_ARTIST__true: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{kunstner efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{kunstner fornavnsinitialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{kunstner efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{kunstner fornavnsinitialer2}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{kunstner efternavn3}',
                        FIELD_AUTHOR_FIRST_NAME: '{kunstner fornavnsinitialer3}'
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
        expect(citationType.render(citation.data)).toEqual('{kunstner efternavn}, {kunstner fornavnsinitialer}., {kunstner efternavn2}, {kunstner fornavnsinitialer2}. & {kunstner efternavn3}, {kunstner fornavnsinitialer3}. ({år for copyright}). <i>{titel på album}</i> [Album]. {pladeselskabets navn}. {url}')
    })

    // Alle obligatoriske felter + URL
    it('renders with URL', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_ARTIST__true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{kunstner efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{kunstner fornavnsinitialer}'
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
        expect(citationType.render(citation.data)).toEqual('{kunstner efternavn}, {kunstner fornavnsinitialer}. <i>{titel på album}</i> [Album]. {pladeselskabets navn}. {url}')
    })

    it('renders with original year', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_ARTIST__true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{kunstner efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{kunstner fornavnsinitialer}'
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
        expect(citationType.render(citation.data)).toEqual('{kunstner efternavn}, {kunstner fornavnsinitialer}. ({år for copyright}). <i>{titel på album}</i> [Album]. {pladeselskabets navn}. {url} (Originalværk udgivet {originalår})')
    })

    // LIT-226
    it('renders with artist aliases', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_ARTIST__true: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{ignored}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{ignored}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias2}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{ignored}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias3}'
                    }
                ],
                checkboxes: {
                    FIELD_AUTHOR_ALIAS: true
                }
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
        expect(citationType.render(citation.data)).toEqual('{alias}, {alias2} & {alias3}. ({år for copyright}). <i>{titel på album}</i> [Album]. {pladeselskabets navn}. {url}')
    })

    it('renders with all possible fields', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_ARTIST__true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{kunstner efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{kunstner fornavnsinitialer}'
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
        expect(citationType.render(citation.data)).toEqual('{kunstner efternavn}, {kunstner fornavnsinitialer}. ({år for copyright}). <i>{titel på album}</i> [Album]. {pladeselskabets navn}. {url} (Originalværk udgivet {originalår})')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_MUSIC_TITLE: {
                FIELD_MUSIC_SONG_TITLE: '{sangtitel}',
                FIELD_MUSIC_TITLE_OF_ALBUM: '{titel på album}'
            },
            SECTION_MUSIC_ARTIST__true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{kunstner efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{kunstner fornavnsinitialer}'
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
        expect(citationType.sortKey(citation.data)).toEqual('{kunstner efternavn}, {kunstner fornavnsinitialer}. ({år for copyright}) {titel på album}')
    })
})
