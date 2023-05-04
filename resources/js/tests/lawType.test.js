
import {submitCitation, getCitationType } from './utils'

describe("lawType", () => {
    it("Renders full law - online citation when all data is provided", () => {
        const citationType = getCitationType("lov-og-andre-retskilder")
        const data = {
            SECTION_LAW_NAME: {
                FIELD_LAW_NAME: "{law name}"
            },
            SECTION_LAW_ALIAS: {
                FIELD_LAW_ALIAS: "{alias}",
            },
            // SECTION_LAW_DOCUMENT_TYPE cannot be set, so we roll with the default value
            SECTION_LAW_DOCUMENT_NUMBER: {
                FIELD_LAW_DOCUMENT_NUMBER: "123"
            },
            SECTION_LAW_SIGNATURE_DATE: {
                FIELD_LAW_SIGNATURE_DAY: "20",
                FIELD_LAW_SIGNATURE_MONTH: "10",
                FIELD_LAW_SIGNATURE_YEAR: "2000"
            },
            SECTION_LAW_CHAPTER_PARAGRAPH: {
                FIELD_LAW_CHAPTER_NUMBER: "5",
                FIELD_LAW_PARAGRAPH_NUMBER: "7"
            },
            SECTION_LAW_MEDIA_RELEASE_YEAR: {
                FIELD_LAW_RELEASE_YEAR: "2000",
                FIELD_LAW_PUBLISHING_MEDIA: "{publisher name}"
            },
            SECTION_LAW_URL: {
                FIELD_LAW_URL: "{url}"
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data))
            .toEqual("{law name} [{alias}], LOV nr. 123 af 20/10/2000 Kapitel 5 § 7. {publisher name} (2000). {url}")
    })

    it("Renders minimal law - online citation", () => {
        const citationType = getCitationType("lov-og-andre-retskilder")
        const data = {
            SECTION_LAW_NAME: {
                FIELD_LAW_NAME: "{law name}"
            },
            // SECTION_LAW_DOCUMENT_TYPE cannot be set, so we roll with the default value
            SECTION_LAW_DOCUMENT_NUMBER: {
                FIELD_LAW_DOCUMENT_NUMBER: "123"
            },
            SECTION_LAW_MEDIA_RELEASE_YEAR: {
                FIELD_LAW_RELEASE_YEAR: "2000"
            },
            SECTION_LAW_URL: {
                FIELD_LAW_URL: "{url}"
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data))
            .toEqual("{law name}, LOV nr. 123 (2000). {url}")
    })

    it('Supplies a sort key for law - online', () => {
        const citationType = getCitationType("lov-og-andre-retskilder")
        const data = {
            SECTION_LAW_NAME: {
                FIELD_LAW_NAME: "{law name}"
            },
            // SECTION_LAW_DOCUMENT_TYPE cannot be set, so we roll with the default value
            SECTION_LAW_DOCUMENT_NUMBER: {
                FIELD_LAW_DOCUMENT_NUMBER: "123"
            },
            SECTION_LAW_MEDIA_RELEASE_YEAR: {
                FIELD_LAW_RELEASE_YEAR: "2000"
            },
            SECTION_LAW_URL: {
                FIELD_LAW_URL: "{url}"
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{law name} 2000')
    })

    it("Renders full law - printed citation when all data is provided", () => {
        const citationType = getCitationType("lov-og-andre-retskilder-trykt")
        const data = {
            SECTION_LAW_NAME: {
                FIELD_LAW_NAME: "{law name}"
            },
            SECTION_LAW_ALIAS: {
                FIELD_LAW_ALIAS: "{alias}"
            },
            // SECTION_LAW_DOCUMENT_TYPE cannot be set, so we roll with the default value
            SECTION_LAW_DOCUMENT_NUMBER: {
                FIELD_LAW_DOCUMENT_NUMBER: "123"
            },
            SECTION_LAW_SIGNATURE_DATE: {
                FIELD_LAW_SIGNATURE_DAY: "20",
                FIELD_LAW_SIGNATURE_MONTH: "10",
                FIELD_LAW_SIGNATURE_YEAR: "2000"
            },
            SECTION_LAW_CHAPTER_PARAGRAPH_PAGE: {
                FIELD_LAW_CHAPTER_NUMBER: "5",
                FIELD_LAW_PARAGRAPH_NUMBER: "7",
                FIELD_LAW_PAGE_NUMBER: "9"
            },
            SECTION_LAW_MEDIA_DEPARTMENT: {
                FIELD_LAW_DEPARTMENT: "{department name}",
                FIELD_LAW_PUBLISHING_MEDIA: "{publisher name}"
            },
            SECTION_LAW_RELEASE_YEAR: {
                FIELD_LAW_RELEASE_YEAR: "1999"
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data))
            .toEqual("{law name} [{alias}], LOV nr. 123 af 20/10/2000 Kapitel 5 § 7. {publisher name}: {department name}, s.9 (1999)")
    })

    it("Renders minimal law - printed citation", () => {
        const citationType = getCitationType("lov-og-andre-retskilder-trykt")
        const data = {
            SECTION_LAW_NAME: {
                FIELD_LAW_NAME: "{law name}"
            },
            // SECTION_LAW_DOCUMENT_TYPE cannot be set, so we roll with the default value
            SECTION_LAW_DOCUMENT_NUMBER: {
                FIELD_LAW_DOCUMENT_NUMBER: "123"
            },
            SECTION_LAW_MEDIA_DEPARTMENT: {
                FIELD_LAW_PUBLISHING_MEDIA: "{publishing media}"
            },
            SECTION_LAW_RELEASE_YEAR: {
                FIELD_LAW_RELEASE_YEAR: "1999"
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data))
            .toEqual("{law name}, LOV nr. 123. {publishing media} (1999)")
    })

    it('Supplies a sort key for law - printed', () => {
        const citationType = getCitationType("lov-og-andre-retskilder-trykt")
        const data = {
            SECTION_LAW_NAME: {
                FIELD_LAW_NAME: "{law name}"
            },
            // SECTION_LAW_DOCUMENT_TYPE cannot be set, so we roll with the default value
            SECTION_LAW_DOCUMENT_NUMBER: {
                FIELD_LAW_DOCUMENT_NUMBER: "123"
            },
            SECTION_LAW_MEDIA_DEPARTMENT: {
                FIELD_LAW_PUBLISHING_MEDIA: "{publishing media}"
            },
            SECTION_LAW_RELEASE_YEAR: {
                FIELD_LAW_RELEASE_YEAR: "1999"
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{law name} 1999 {publishing media}')
    })
})
