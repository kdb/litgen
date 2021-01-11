import {submitCitation, getCitationType } from './utils'

describe('newspaperType', () => {
    const citationType = getCitationType('avisartikel')

    // Avisartikel
    it('renders simple case', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}'
                }]
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_DAY: '{dag}',
                FIELD_MONTH: '{måned}',
                FIELD_YEAR: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{artiklens titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            },
            SECTION_NAME_OF_NEWSPAPER: {
                FIELD_NAME_NEWSPAPER: '{navn på avis}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '3',
                        FIELD_PAGENR_TO: ''
                    },
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: '5'
                    },
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: ''
                    },
                    {
                        FIELD_PAGENR_FROM: '10',
                        FIELD_PAGENR_TO: '20'
                    },
                    {
                        FIELD_PAGENR_FROM: '42',
                        FIELD_PAGENR_TO: '42'
                    }
                ]
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initialer}. ({år}, {dag}. {måned}). {artiklens titel}: {undertitel} [{uddybende oplysninger}]. <i>{navn på avis}</i>, s. 3, s. 5, s. 10-20, s. 42.')
    })

    // Avisartikel i specialtillæg/særtillæg
    it('renders with section', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}'
                }]
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_DAY: '{dag}',
                FIELD_MONTH: '{måned}',
                FIELD_YEAR: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{artiklens titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            },
            SECTION_NAME_OF_NEWSPAPER: {
                FIELD_NAME_NEWSPAPER: '{navn på avis}'
            },
            SECTION_NAME_OF_SECTION_OR_APPENDIX: {
                FIELD_NAME_SECTION_OR_APPENDIX: '{navn på section}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '42',
                        FIELD_PAGENR_TO: '42'
                    }
                ]
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initialer}. ({år}, {dag}. {måned}). {artiklens titel}: {undertitel} [{uddybende oplysninger}]. <i>{navn på avis}, {navn på section}</i>, s. 42.')
    })

    // URL:
    it('renders with url', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}'
                }]
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_DAY: '{dag}',
                FIELD_MONTH: '{måned}',
                FIELD_YEAR: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{artiklens titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            },
            SECTION_NAME_OF_NEWSPAPER: {
                FIELD_NAME_NEWSPAPER: '{navn på avis}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '42',
                        FIELD_PAGENR_TO: '42'
                    }
                ]
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initialer}. ({år}, {dag}. {måned}). {artiklens titel}: {undertitel} [{uddybende oplysninger}]. <i>{navn på avis}</i>, s. 42. {url}')
    })

    // LIT-111
    it('renders without additional annotations', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}'
                }]
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_DAY: '{dag}',
                FIELD_MONTH: '{måned}',
                FIELD_YEAR: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{artiklens titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_NAME_OF_NEWSPAPER: {
                FIELD_NAME_NEWSPAPER: '{navn på avis}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '3',
                        FIELD_PAGENR_TO: ''
                    },
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: '5'
                    },
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: ''
                    },
                    {
                        FIELD_PAGENR_FROM: '10',
                        FIELD_PAGENR_TO: '20'
                    },
                    {
                        FIELD_PAGENR_FROM: '42',
                        FIELD_PAGENR_TO: '42'
                    }
                ]
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initialer}. ({år}, {dag}. {måned}). {artiklens titel}: {undertitel}. <i>{navn på avis}</i>, s. 3, s. 5, s. 10-20, s. 42.')
    })

    it('renders without page numbers', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}'
                }]
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_DAY: '{dag}',
                FIELD_MONTH: '{måned}',
                FIELD_YEAR: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{artiklens titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            },
            SECTION_NAME_OF_NEWSPAPER: {
                FIELD_NAME_NEWSPAPER: '{navn på avis}'
            },
            SECTION_MATERIAL_ID__url_false: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initialer}. ({år}, {dag}. {måned}). {artiklens titel}: {undertitel} [{uddybende oplysninger}]. <i>{navn på avis}</i>. {url}')
    })

    // LIT-294
    it('renders without author', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initialer}',
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}'
                }],
                checkboxes: {
                    FIELD_AUTHOR_UNKNOWN: true
                }
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_DAY: '{dag}',
                FIELD_MONTH: '{måned}',
                FIELD_YEAR: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{artiklens titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            },
            SECTION_NAME_OF_NEWSPAPER: {
                FIELD_NAME_NEWSPAPER: '{navn på avis}'
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{artiklens titel}: {undertitel} [{uddybende oplysninger}]. ({år}, {dag}. {måned}). <i>{navn på avis}</i>.')
    })


    it('supplies a sort key', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_DAY: '{dag}',
                FIELD_MONTH: '{måned}',
                FIELD_YEAR: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_NAME_OF_NEWSPAPER: {
                FIELD_NAME_NEWSPAPER: '{navn på avis}'
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}) {titel}: {undertitel}')
    })

    it('supplies a sort key when no author', () => {
        const data = {
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
                checkboxes: {
                    FIELD_AUTHOR_UNKNOWN: true
                }
            },
            SECTION_RELEASE_DATE__true: {
                FIELD_DAY: '{dag}',
                FIELD_MONTH: '{måned}',
                FIELD_YEAR: '{år}',
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_NAME_OF_NEWSPAPER: {
                FIELD_NAME_NEWSPAPER: '{navn på avis}'
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{titel}: {undertitel} ({år})')
    })
})
