
import {submitCitation, getCitationType } from './utils'

describe('journalOnlineType', () => {
    const citationType = getCitationType('tidsskriftartikel-online')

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
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE: {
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42. {url}')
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
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE: {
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{url}'
            }

        }

        let citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. (s.d.). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42. {url}')

        data.SECTION_RELEASE_DATE.FIELD_YEAR = '{udgivelsesår}'
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42. {url}')

        data.SECTION_RELEASE_DATE.FIELD_MONTH = '{udgivelsesmåned}'
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}, {udgivelsesmåned}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42. {url}')

        data.SECTION_RELEASE_DATE.FIELD_DAY = '{udgivelsesdag}'
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}, {udgivelsesdag}. {udgivelsesmåned}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42. {url}')

        // Skipping month should not render day.
        data.SECTION_RELEASE_DATE = {
            FIELD_DAY: '{udgivelsesdag}',
            FIELD_YEAR: '{udgivelsesår}'

        }
        citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42. {url}')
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
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE: {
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}</i>, ({nummer}), s. 3, s. 10-12, s. 42. {url}')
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
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE: {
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('Anonym. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42. {url}')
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
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE: {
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{titel på artikel}. ({udgivelsesår}). <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42. {url}')
    })

    // Alle obligatoriske felter + Online med url
    it('renders doi', () => {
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
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE: {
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
            SECTION_MATERIAL_ID: {
                test_toggle: true,
                FIELD_DOI: '{doi}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42. {doi}')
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
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE: {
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>({nummer}). {url}')
    })

    it('renders with additional annotation', () => {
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
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE: {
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
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{url}'
            },
            SECTION_ADDTIONAL_ANNOTATIONS: {
                FIELD_ADDITIONAL_ANNOTATIONS: '{uddybende oplysninger}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel} [{uddybende oplysninger}]. <i>{titel på tidsskrift}, {årgang}</i>({nummer}), 3, 10-12, 42. {url}')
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
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE: {
                FIELD_YEAR: '{udgivelsesdato}'
            },
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesdato}) {titel på artikel}')
    })

    // LIT-282
    it('renders without year and number', () => {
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
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_YEAR_PERIOD: '',
                FIELD_NUMBER: '',
            },
            SECTION_RELEASE_DATE: {
                FIELD_YEAR: '{udgivelsesår}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: '',
                    }
                ]
            },
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}</i>. {url}')
    })

    // LIT-282
    it('renders with year only', () => {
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
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '',
            },
            SECTION_RELEASE_DATE: {
                FIELD_YEAR: '{udgivelsesår}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: '',
                    }
                ]
            },
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}, {årgang}</i>. {url}')
    })

    // LIT-282
    it('renders with number only', () => {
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
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_YEAR_PERIOD: '',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE: {
                FIELD_YEAR: '{udgivelsesår}'
            },
            SECTION_PAGE_NR__list: {
                fields: [
                    {
                        FIELD_PAGENR_FROM: '',
                        FIELD_PAGENR_TO: '',
                    }
                ]
            },
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatterefternavn}, {fornavnsinitialer}. ({udgivelsesår}). {titel på artikel}. <i>{titel på tidsskrift}</i>, ({nummer}). {url}')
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
                    FIELD_AUTHOR_UNKNOWN: true
                }
            },
            SECTION_YEAR_AND_NUMBER__false: {
                FIELD_YEAR_PERIOD: '{årgang}',
                FIELD_NUMBER: '{nummer}',
            },
            SECTION_RELEASE_DATE: {
                FIELD_YEAR: '{udgivelsesdato}'
            },
            SECTION_MATERIAL_ID: {
                FIELD_URL_OR_DB: '{url}'
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{titel på artikel} ({udgivelsesdato})')
    })
})
