import { submitCitation, getCitationType } from './utils'

describe('audiobookType', () => {
    const citationType = getCitationType('ai')
    const completeData = {
        SECTION_COMPANY: {
            FIELD_COMPANY_BEHIND_AI_SOLUTION: '{company}'
        },
        SECTION_LANGUAGE_MODEL: {
            FIELD_NAME_OF_LANGUAGE_MODEL: '{name}',
            FIELD_VERSION: '{version}',
            FIELD_RELEASE_YEAR: '{year}'
        },
        SECTION_DESCRIPTION: {
            FIELD_DESCRIPTION: '{description}'
        },
        SECTION_URL: {
            FIELD_URL: '{url}'
        }
    }

    // Alle obligatoriske felter udfyldt
    it('renders full citation', () => {
        const citation = submitCitation(citationType, completeData)
        expect(citationType.render(citation.data)).toEqual('{company}. ({year}). <i>{name}</i> ({version}) [{description}]. {url}')
    })

    it('supplies a sort key', () => {
        const citation = submitCitation(citationType, completeData)
        expect(citationType.sortKey(citation.data)).toEqual('{company} {year} {name} {url}')
    })

    it('renders citation without description', () => {
        const data = {
            SECTION_COMPANY: {
                FIELD_COMPANY_BEHIND_AI_SOLUTION: '{company}'
            },
            SECTION_LANGUAGE_MODEL: {
                FIELD_NAME_OF_LANGUAGE_MODEL: '{name}',
                FIELD_VERSION: '{version}',
                FIELD_RELEASE_YEAR: '{year}'
            },
            SECTION_DESCRIPTION: {
                FIELD_DESCRIPTION: null
            },
            SECTION_URL: {
                FIELD_URL: '{url}'
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{company}. ({year}). <i>{name}</i> ({version}). {url}')
    })

    it('renders citation without version', () => {
        const data = {
            SECTION_COMPANY: {
                FIELD_COMPANY_BEHIND_AI_SOLUTION: '{company}'
            },
            SECTION_LANGUAGE_MODEL: {
                FIELD_NAME_OF_LANGUAGE_MODEL: '{name}',
                FIELD_VERSION: null,
                FIELD_RELEASE_YEAR: '{year}'
            },
            SECTION_DESCRIPTION: {
                FIELD_DESCRIPTION: '{description}'
            },
            SECTION_URL: {
                FIELD_URL: '{url}'
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{company}. ({year}). <i>{name}</i> [{description}]. {url}')
    })

    it('renders citation without description or version', () => {
        const data = {
            SECTION_COMPANY: {
                FIELD_COMPANY_BEHIND_AI_SOLUTION: '{company}'
            },
            SECTION_LANGUAGE_MODEL: {
                FIELD_NAME_OF_LANGUAGE_MODEL: '{name}',
                FIELD_VERSION: null,
                FIELD_RELEASE_YEAR: '{year}'
            },
            SECTION_DESCRIPTION: {
                FIELD_DESCRIPTION: null
            },
            SECTION_URL: {
                FIELD_URL: '{url}'
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{company}. ({year}). <i>{name}</i>. {url}')
    })
})
