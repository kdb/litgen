import {submitCitation, getCitationType } from './utils'

describe('programEpisodeType', () => {
    const citationType = getCitationType('program-episode')


    // TV-fiktion: Alle obligatoriske felter.
    it('renders simple case', () => {
        const data = {
            SECTION_TITLE_serie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_EPISODE_TITLE: '{episode titel}',
            },
            SECTION_INSTRUCTOR__with_checkbox: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PROGRAM_SCRIPT_WRITER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{manus efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{manus fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producer efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producer initialer}'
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
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            },
            SECTION_MATERIAL_ID__url_false: {
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{manus efternavn}, {manus fornavnsinitialer}. (Manuskriptforfatter) & {efternavn}, {fornavnsinitialer}. (Instruktør). ({år}). {episode titel} (Sæson {sæson nummer}, Episode {episode nummer}) [{uddybende oplysninger}]. I: {producer initialer}. {producer efternavn} (Producer), <i>{titel}</i>. {produktionsselskab}.')
    })

    it('renders with all data', () => {
        const data = {
            SECTION_TITLE_serie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_EPISODE_TITLE: '{episode titel}',
            },
            SECTION_INSTRUCTOR__with_checkbox: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER: {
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
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{manus efternavn}, {manus fornavnsinitialer}. (Manuskriptforfatter) & {efternavn}, {fornavnsinitialer}. (Instruktør). ({år}). {episode titel} (Sæson {sæson nummer}, Episode {episode nummer}) [{uddybende oplysninger}]. I: {producer initialer}. {producer efternavn} (Producer), <i>{titel}</i>. {produktionsselskab}. {url}')
    })

    it('renders with multiple script writers/instructors/producers', () => {
        const data = {
            SECTION_TITLE_serie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_EPISODE_TITLE: '{episode titel}',
            },
            SECTION_INSTRUCTOR__with_checkbox: {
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
            SECTION_PRODUCER: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{producer efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{producer initialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{producer efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{producer initialer2}'
                    }
                ]
            },
            SECTION_PROGRAM_SCRIPT_WRITER: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{manus efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{manus fornavnsinitialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{manus efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{manus fornavnsinitialer2}'
                    }
                ]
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
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{manus efternavn}, {manus fornavnsinitialer}. (Manuskriptforfatter), {manus efternavn2}, {manus fornavnsinitialer2}. (Manuskriptforfatter), {efternavn}, {fornavnsinitialer}. (Instruktør) & {efternavn2}, {fornavnsinitialer2}. (Instruktør). ({år}). {episode titel} (Sæson {sæson nummer}, Episode {episode nummer}) [{uddybende oplysninger}]. I: {producer initialer}. {producer efternavn} & {producer initialer2}. {producer efternavn2} (Producere), <i>{titel}</i>. {produktionsselskab}. {url}')
    })

    // LIT-218
    it('renders with multiple script writers/instructors/producers aliases', () => {
        const data = {
            SECTION_TITLE_serie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_EPISODE_TITLE: '{episode titel}',
            },
            SECTION_INSTRUCTOR__with_checkbox: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{not shown}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias1}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{not shown}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias2}'
                    }
                ],
                checkboxes: {
                    FIELD_AUTHOR_ALIAS: true,
                }
            },
            SECTION_PRODUCER: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{producer efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{producer initialer}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{producer efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{producer initialer2}'
                    }
                ]
            },
            SECTION_PROGRAM_SCRIPT_WRITER: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{not shown}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias3}'
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{not shown}',
                        FIELD_AUTHOR_FIRST_NAME: '{alias4}'
                    }
                ],
                checkboxes: {
                    FIELD_AUTHOR_ALIAS: true,
                }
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
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{alias3} (Manuskriptforfatter), {alias4} (Manuskriptforfatter), {alias1} (Instruktør) & {alias2} (Instruktør). ({år}). {episode titel} (Sæson {sæson nummer}, Episode {episode nummer}) [{uddybende oplysninger}]. I: {producer initialer}. {producer efternavn} & {producer initialer2}. {producer efternavn2} (Producere), <i>{titel}</i>. {produktionsselskab}. {url}')
    })

    // LIT-271
    it('renders instructor as scriptwriter', () => {
        const data = {
            SECTION_TITLE_serie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_EPISODE_TITLE: '{episode titel}',
            },
            SECTION_INSTRUCTOR__with_checkbox: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{ignored}',
                    FIELD_AUTHOR_FIRST_NAME: '{ignored}'
                }],
                checkboxes: {
                    FIELD_MOVIE_INSTRUCTOR_IS_PRODUCER: true
                }
            },
            SECTION_PROGRAM_SCRIPT_WRITER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{manus efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{manus fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producer efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producer initialer}'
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
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            },
            SECTION_MATERIAL_ID__url_false: {
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{manus efternavn}, {manus fornavnsinitialer}. (Manuskriptforfatter & Instruktør). ({år}). {episode titel} (Sæson {sæson nummer}, Episode {episode nummer}) [{uddybende oplysninger}]. I: {producer initialer}. {producer efternavn} (Producer), <i>{titel}</i>. {produktionsselskab}.')
    })


    it('supplies a sort key', () => {
        const data = {
            SECTION_TITLE_serie: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_EPISODE_TITLE: '{episode titel}',
            },
            SECTION_INSTRUCTOR__with_checkbox: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}'
                }]
            },
            SECTION_PROGRAM_SCRIPT_WRITER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{manus efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{manus fornavnsinitialer}'
                }]
            },
            SECTION_PRODUCER: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{producer efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{producer initialer}'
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
            },
            SECTION_ADDTIONAL_ANNOTATIONS__true: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{manus efternavn}, {manus fornavnsinitialer}. ({år}) {titel}')
    })
})
