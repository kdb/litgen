
import {submitCitation, getCitationType } from './utils'

describe('journalType', () => {
    const citationType = getCitationType('tidsskriftartikel')

    // Alle obligatoriske felter
    it('renders simple case', () => {
        const data = {
            SECTION_TITLE__journal: {
                FIELD_ARTICLE_TITLE: '{titel på artikel}',
                FIELD_JOURNAL_TITLE: '{titel på tidsskrift}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}',
                }]
            },
            SECTION_YEAR_AND_NUMBER: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{udgivelsesår}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: '3',
                    },
                    {
                        FIELD_PAGENR_FROM: '10',
                        FIELD_PAGENR_TO: '12',
                    },
                    {
                        FIELD_PAGENR_FROM: '42',
                        FIELD_PAGENR_TO: '42',
                    }
                ]
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42.')
    })

    it('renders publish date properly', () => {
        const data = {
            SECTION_TITLE__journal: {
                FIELD_ARTICLE_TITLE: '{titel på artikel}',
                FIELD_JOURNAL_TITLE: '{titel på tidsskrift}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}',
                }]
            },
            SECTION_YEAR_AND_NUMBER: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{udgivelsesår}',
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: '3',
                    },
                    {
                        FIELD_PAGENR_FROM: '10',
                        FIELD_PAGENR_TO: '12',
                    },
                    {
                        FIELD_PAGENR_FROM: '42',
                        FIELD_PAGENR_TO: '42',
                    }
                ]
            },
        }

        let citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42.')

        data.SECTION_RELEASE_DATE__year__true.FIELD_MONTH = '{udgivelsesmåned}'
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}, {udgivelsesmåned}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42.')

        data.SECTION_RELEASE_DATE__year__true.FIELD_DAY = '{udgivelsesdag}'
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}, {udgivelsesdag}. {udgivelsesmåned}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42.')

        // Skipping month should not render day.
        data.SECTION_RELEASE_DATE__year__true = {
            FIELD_DAY: '{udgivelsesdag}',
            FIELD_YEAR: '{udgivelsesår}'

        }
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42.')
    })

    it('renders pages differently if no year', () => {
        const data = {
            SECTION_TITLE__journal: {
                FIELD_ARTICLE_TITLE: '{titel på artikel}',
                FIELD_JOURNAL_TITLE: '{titel på tidsskrift}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}',
                }]
            },
            SECTION_YEAR_AND_NUMBER: {
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{udgivelsesår}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: '3',
                    },
                    {
                        FIELD_PAGENR_FROM: '10',
                        FIELD_PAGENR_TO: '12',
                    },
                    {
                        FIELD_PAGENR_FROM: '42',
                        FIELD_PAGENR_TO: '42',
                    }
                ]
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}</i>, ({nummer}), s. 3, s. 10-12, s. 42.')
    })

    // Alle obligatoriske felter + anonym forfatter.
    it('renders anonymous author', () => {
        const data = {
            SECTION_TITLE__journal: {
                FIELD_ARTICLE_TITLE: '{titel på artikel}',
                FIELD_JOURNAL_TITLE: '{titel på tidsskrift}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: 'not used',
                    FIELD_AUTHOR_FIRST_NAME: 'not used',
                }],
                checkboxes: {
                    FIELD_AUTHOR_ANONYMOUS: true
                }
            },
            SECTION_YEAR_AND_NUMBER: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{udgivelsesår}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: '3',
                    },
                    {
                        FIELD_PAGENR_FROM: '10',
                        FIELD_PAGENR_TO: '12',
                    },
                    {
                        FIELD_PAGENR_FROM: '42',
                        FIELD_PAGENR_TO: '42',
                    }
                ]
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('Anonym. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42.')
    })

    // Alle obligatoriske felter + ukendt forfatter
    it('renders unknown author', () => {
        const data = {
            SECTION_TITLE__journal: {
                FIELD_ARTICLE_TITLE: '{titel på artikel}',
                FIELD_JOURNAL_TITLE: '{titel på tidsskrift}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: 'not used',
                    FIELD_AUTHOR_FIRST_NAME: 'not used',
                }],
                checkboxes: {
                    FIELD_AUTHOR_UNKNOWN: true
                }
            },
            SECTION_YEAR_AND_NUMBER: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{udgivelsesår}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: '3',
                    },
                    {
                        FIELD_PAGENR_FROM: '10',
                        FIELD_PAGENR_TO: '12',
                    },
                    {
                        FIELD_PAGENR_FROM: '42',
                        FIELD_PAGENR_TO: '42',
                    }
                ]
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{titel på artikel}. ({udgivelsesår}). <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42.')
    })

    it('renders without page numbers', () => {
        const data = {
            SECTION_TITLE__journal: {
                FIELD_ARTICLE_TITLE: '{titel på artikel}',
                FIELD_JOURNAL_TITLE: '{titel på tidsskrift}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}',
                }]
            },
            SECTION_YEAR_AND_NUMBER: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{udgivelsesår}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: '',
                    },
                ]
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}).')
    })

    it('renders additional information', () => {
        const data = {
            SECTION_TITLE__journal: {
                FIELD_ARTICLE_TITLE: '{titel på artikel}',
                FIELD_JOURNAL_TITLE: '{titel på tidsskrift}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}',
                }]
            },
            SECTION_YEAR_AND_NUMBER: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{udgivelsesår}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: '3',
                    },
                    {
                        FIELD_PAGENR_FROM: '10',
                        FIELD_PAGENR_TO: '12',
                    },
                    {
                        FIELD_PAGENR_FROM: '42',
                        FIELD_PAGENR_TO: '42',
                    }
                ]
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel} [{uddybende oplysninger}]. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42.')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_TITLE__journal: {
                FIELD_ARTICLE_TITLE: '{titel på artikel}',
                FIELD_JOURNAL_TITLE: '{titel på tidsskrift}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields:[{
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}',
                }]
            },
            SECTION_YEAR_AND_NUMBER: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{udgivelsesdato}'
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesdato}) {titel på artikel}')
    })

    it('supplies a sort key when author unknown', () => {
        const data = {
            SECTION_TITLE__journal: {
                FIELD_ARTICLE_TITLE: '{titel på artikel}',
                FIELD_JOURNAL_TITLE: '{titel på tidsskrift}'
            },
            SECTION_AUTHOR__unknown_anonymous: {
                fields:[{
                    FIELD_AUTHOR_LAST_NAME: '{forfatterefternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{fornavnsinitialer}',
                }],
                checkboxes: {
                    FIELD_AUTHOR_UNKNOWN: true,
                }
            },
            SECTION_YEAR_AND_NUMBER: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE__year__true: {
                FIELD_YEAR: '{udgivelsesdato}'
            },
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{titel på artikel} ({udgivelsesdato})')
    })
})
