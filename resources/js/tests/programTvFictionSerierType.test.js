import {submitCitation, getCitationType } from './utils'

describe('programTvFictionSerierType', () => {
    const citationType = getCitationType('program-tv-fiction-serier')


    // TV-fiktion: Alle obligatoriske felter.
    it('renders simple case', () => {
        const data = {
            SECTION_TITLE_serie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_EPISODE_TITLE: ''
            },
            SECTION_INSTRUCTOR: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER__false: {},
            SECTION_PROGRAM_SCRIPT_WRITER: {},
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_SERIE: {
                FIELD_SEASON_NR: '{sæson nummer}',
                FIELD_EPISODE_NR: '{episode nummer}'
            },
            SECTION_PROGRAM_PRODUCTION: {
                FIELD_NAME: '{produktionsselskab}',
                FIELD_CITY: '{by}',
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Instruktør). ({år}). Sæson {sæson nummer}, episode {episode nummer} [{uddybende oplysninger}]. <i>{titel}</i>. {by}: {produktionsselskab}.')
    })

    // LIT-134
    it('renders with optional country', () => {
        const data = {
            SECTION_TITLE_serie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_EPISODE_TITLE: ''
            },
            SECTION_INSTRUCTOR: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_SERIE: {
                FIELD_SEASON_NR: '{sæson nummer}',
                FIELD_EPISODE_NR: '{episode nummer}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        data.SECTION_PROGRAM_PRODUCTION = {
            FIELD_NAME: '{produktionsselskab}',
            FIELD_CITY: '{by}',
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. (Instruktør). ({år}). Sæson {sæson nummer}, episode {episode nummer} [{uddybende oplysninger}]. <i>{titel}</i>. {by}: {produktionsselskab}.')
    })

    it('renders with all data', () => {
        const data = {
            SECTION_TITLE_serie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_EPISODE_TITLE: '{titel på episode}'
            },
            SECTION_INSTRUCTOR: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER__false: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producer efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producer initialer}'
                }]
            },
            SECTION_PROGRAM_SCRIPT_WRITER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{manus efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{manus fornavnsinitialer}'
                }]
            },
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_SERIE: {
                FIELD_SEASON_NR: '{sæson nummer}',
                FIELD_EPISODE_NR: '{episode nummer}'
            },
            SECTION_PROGRAM_PRODUCTION: {
                FIELD_NAME: '{produktionsselskab}',
                FIELD_COUNTRY: '{land}',
                FIELD_CITY: '{by}',
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{manus efternavn}, {manus fornavnsinitialer}. (Manuskriptforfatter) & {efternavn}, {fornavnsinitialer}. (Instruktør). ({år}). {titel på episode}, sæson {sæson nummer}, episode {episode nummer} [{uddybende oplysninger}]. I: {producer initialer}. {producer efternavn} (Producent), <i>{titel}</i>. {by}, {land}: {produktionsselskab}.')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_TITLE_serie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_EPISODE_TITLE: ''
            },
            SECTION_INSTRUCTOR: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER__false: {},
            SECTION_PROGRAM_SCRIPT_WRITER: {},
            SECTION_VERSION__release_year: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}'
            },
            SECTION_SERIE: {
                FIELD_SEASON_NR: '{sæson nummer}',
                FIELD_EPISODE_NR: '{episode nummer}'
            },
            SECTION_PROGRAM_PRODUCTION: {
                FIELD_NAME: '{produktionsselskab}',
                FIELD_CITY: '{by}',
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{efternavn}, {fornavnsinitialer}. ({år}) {titel}')
    })
})
