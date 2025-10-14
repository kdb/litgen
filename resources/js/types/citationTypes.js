import { NAVIGATION_MENU_TYPES, MATERIAL_TYPES } from './navigationTypes'
import { SECTIONS_TYPES, joinNames } from './sectionsTypes'

const {
    SECTION_ABOUT_INTERVIEW,
    SECTION_ABOUT_REVIEW,
    SECTION_ADDTIONAL_ANNOTATIONS__true,
    SECTION_ADDTIONAL_ANNOTATIONS,
    SECTION_ART_ARTIST,
    SECTION_AUTHOR__alias,
    SECTION_AUTHOR__all_true,
    SECTION_AUTHOR__bookPart_part,
    SECTION_AUTHOR__eBook,
    SECTION_AUTHOR__thesis,
    SECTION_AUTHOR__unknown_anonymous,
    SECTION_COMPANY,
    SECTION_DESCRIBE_FORMAT,
    SECTION_DESCRIPTION,
    SECTION_EDITOR__true,
    SECTION_EDITOR,
    SECTION_EDUCATION_AND_INSTITUTION__name__false,
    SECTION_EDUCATION_AND_INSTITUTION__name__true,
    SECTION_EDUCATION_AND_INSTITUTION,
    SECTION_HOST,
    SECTION_INSTRUCTOR__unknown,
    SECTION_INSTRUCTOR__with_checkbox,
    SECTION_INSTRUCTOR,
    SECTION_LANGUAGE_MODEL,
    SECTION_LAW_ALIAS,
    SECTION_LAW_CHAPTER_PARAGRAPH_PAGE,
    SECTION_LAW_CHAPTER_PARAGRAPH,
    SECTION_LAW_DOCUMENT_NUMBER,
    SECTION_LAW_DOCUMENT_TYPE,
    SECTION_LAW_MEDIA_DEPARTMENT,
    SECTION_LAW_MEDIA_RELEASE_YEAR,
    SECTION_LAW_NAME,
    SECTION_LAW_RELEASE_YEAR,
    SECTION_LAW_SIGNATURE_DATE,
    SECTION_LAW_URL,
    SECTION_LOCALIZATION_DATE,
    SECTION_MATERIAL_ID__all_true,
    SECTION_MATERIAL_ID__false,
    SECTION_MATERIAL_ID__url_false,
    SECTION_MATERIAL_ID__url_true,
    SECTION_MATERIAL_ID_AND_DOI__publisher__true,
    SECTION_MATERIAL_ID_AND_DOI,
    SECTION_MATERIAL_ID,
    SECTION_MOVIE_PRODUCTION__name__false,
    SECTION_MOVIE_PRODUCTION,
    SECTION_MUSIC_ALBUM,
    SECTION_MUSIC_ARTIST__true,
    SECTION_MUSIC_ARTIST,
    SECTION_MUSIC_COMPOSER,
    SECTION_MUSIC_RECORD__name__false,
    SECTION_MUSIC_RECORD,
    SECTION_MUSIC_TITLE,
    SECTION_MUSIC_YEAR__copyright_true,
    SECTION_MUSIC_YEAR,
    SECTION_NAME_OF_NEWSPAPER,
    SECTION_NAME_OF_PODCAST,
    SECTION_NAME_OF_SECTION_OR_APPENDIX,
    SECTION_NODE_PIECE,
    SECTION_PAGE_NR__list,
    SECTION_PAGE_NR,
    SECTION_PART_TITLE__bookPart,
    SECTION_PHYSICAL_LOCATION,
    SECTION_PRODUCER__false,
    SECTION_PRODUCER_host_false,
    SECTION_PRODUCER,
    SECTION_PRODUCTION_YEAR,
    SECTION_PROGRAM_PRODUCTION,
    SECTION_PROGRAM_SCRIPT_WRITER,
    SECTION_PUBLICATION_DATE,
    SECTION_PUBLISHER__all_false,
    SECTION_PUBLISHER__eBook,
    SECTION_PUBLISHER__name__false,
    SECTION_PUBLISHER__name,
    SECTION_PUBLISHER__thesis,
    SECTION_PUBLISHER_EDITOR,
    SECTION_PUBLISHER_PERSONS__name,
    SECTION_PUBLISHER_PERSONS,
    SECTION_PUBLISHER,
    SECTION_RELEASE_DATE__true,
    SECTION_RELEASE_DATE__year__true,
    SECTION_RELEASE_DATE__year,
    SECTION_RELEASE_DATE,
    SECTION_REPORT,
    SECTION_SERIE,
    SECTION_THESIS_TYPES,
    SECTION_TITLE__journal,
    SECTION_TITLE__movie,
    SECTION_TITLE_ORIGINAL_LANGUAGE,
    SECTION_TITLE_serie,
    SECTION_TITLE_title,
    SECTION_TITLE,
    SECTION_TYPE_OF_ART,
    SECTION_TYPE_OF_RECORDINGS,
    SECTION_URL,
    SECTION_VERSION__edition_release,
    SECTION_VERSION__release_year,
    SECTION_VERSION__releaseyear_orginalyear,
    SECTION_VERSION,
    SECTION_YEAR_AND_NUMBER__false,
    SECTION_YEAR_AND_NUMBER,
} = SECTIONS_TYPES

const {
    NAVIGATION_IMAGERY,
    NAVIGATION_AUDIBLE,
    NAVIGATION_TEXT,
    NAVIGATION_VISUAL,
} = NAVIGATION_MENU_TYPES

const {
    MATERIAL_BOOK,
    MATERIAL_PART_BOOK,
    MATERIAL_THESIS,
    MATERIAL_NEWSPAPER,
    MATERIAL_MOVIE,
    MATERIAL_SOUNDBOOK,
    MATERIAL_MUSIC,
    MATERIAL_WEBSITE,
    MATERIAL_LAW,
    MATERIAL_REPORT,
    MATERIAL_CARTOON_SERIE,
    MATERIAL_CHILDREN_BOOK,
    MATERIAL_ARTWORK,
    MATERIAL_JOURNAL,
    MATERIAL_NODE,
    MATERIAL_TV_PROGRAM,
    MATERIAL_PODCAST,
    MATERIAL_OTHER_RECORDINGS,
    MATERIAL_AI,
} = MATERIAL_TYPES


/*
const bibType = {
    id                  => id for bibliography type
    formatTitle         => danish title visible in Banner and Navigation
    type                => type of bibliography
    urlSlug             => slug getting showed in the url
    materialTitle       => format title visible in Banner dropdown
    materialType        => which bibliographies should be grouped on the /create page
    navigationType      => which menu section in the navigation the bibliography reside
    navigationVisible   => whether the bibliography should be visible
    sections            => which sections a citation consist of
}
*/

const sectionRender = (section, citation, ...rest) => {
    const data = citation[section.keyName] || {}

    if (typeof section.render === 'undefined') {
        throw "No render for " + section.keyName
    }

    return section.render(data, ...rest)
}

export const citationsSort = bibliogrophy => {
    return bibliogrophy.sort((a, b) => {
        // Replace comma and dash with space so they sort above alpha-numerics.
        return a.sortKey.replace(/[,-]/, ' ').localeCompare(b.sortKey.replace(/[,-]/, ' '))
    })
}

const bookType = {
    id: '1',
    formatTitle: 'Bog',
    type: 'book',
    urlSlug: 'bog',
    apiMaterialTypeName: "BOOK",
    materialTitle: 'Trykt bog',
    materialType: MATERIAL_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__all_true,
        SECTION_EDITOR,
        SECTION_VERSION__edition_release,
        SECTION_PUBLISHER__name
    ],
    render: function (citation) {
        let author = joinNames(sectionRender(SECTION_AUTHOR__all_true, citation))
        if (!author) {
            let editor = joinNames(sectionRender(SECTION_EDITOR, citation, true))
            if (editor) {
                author = editor + ' (Red.).'
            }
        }
        const edition = sectionRender(SECTION_VERSION__edition_release, citation)
        const editionRender = edition[1] ? ' (' + edition[1] + ')' : ''
        const publisher = sectionRender(SECTION_PUBLISHER__name, citation)
        if (!author) {
            // Special case for neither author nor editor.
            return '<i>' + sectionRender(SECTION_TITLE, citation) + '</i>. ('
                + edition[0] + ')' + (editionRender ? '.' + editionRender : '') + '. ' +
                publisher + '.' + edition[2]
        }
        else {
            return author + ' ('
                + edition[0] + '). '
                + '<i>' + sectionRender(SECTION_TITLE, citation) + '</i>' + editionRender + '. ' +
                publisher + '.' + edition[2]
        }
    },
    sortKey: function (citation) {
        const edition = sectionRender(SECTION_VERSION__edition_release, citation)
        let author
        // Yeah, horrible, I know.
        if (citation.SECTION_AUTHOR__all_true.checkboxes.FIELD_AUTHOR_EDITOR) {
            author = sectionRender(SECTION_EDITOR, citation, true)
        } else {
            author = sectionRender(SECTION_AUTHOR__all_true, citation)
        }
        return author ?
            author + ' (' + edition[0] + ') ' + sectionRender(SECTION_TITLE, citation) :
            sectionRender(SECTION_TITLE, citation) + ' (' + edition[0] + ')'
    }
}

const eBookType = {
    id: '2',
    formatTitle: 'Bog',
    type: 'eBook',
    urlSlug: 'ebog-eller-online',
    apiMaterialTypeName: "EBOOK",
    materialTitle: 'E-bog / online',
    materialType: MATERIAL_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__eBook,
        SECTION_EDITOR,
        SECTION_VERSION,
        SECTION_PUBLISHER__eBook,
        SECTION_MATERIAL_ID
    ],
    render: function (citation) {
        let author = joinNames(sectionRender(SECTION_AUTHOR__eBook, citation))
        if (!author) {
            author = joinNames(sectionRender(SECTION_EDITOR, citation, true)) + ' (Red.).'
        }
        const edition = sectionRender(SECTION_VERSION, citation)
        const editionRender = edition[1] ? ' (' + edition[1] + ')' : ''
        const publisher = sectionRender(SECTION_PUBLISHER__eBook, citation);
        return (author && !author.includes("undefined") ? author + ' ('
            + edition[0] + '). ' : '') + '<i>' + sectionRender(SECTION_TITLE, citation)
            + (!author || author.includes("undefined") ? '. ' : "") + "</i>"
            + (!author || author.includes("undefined") ? " (" + edition[0] + ")" : "")
            + editionRender + '. ' + (publisher ? publisher + '. ' : '') +
            sectionRender(SECTION_MATERIAL_ID, citation) + edition[2]
    },
    sortKey: function (citation) {
        const edition = sectionRender(SECTION_VERSION, citation)
        let author
        // Yeah, horrible, I know.
        if (citation.SECTION_AUTHOR__eBook.checkboxes.FIELD_AUTHOR_EDITOR) {
            author = sectionRender(SECTION_EDITOR, citation, true)
        } else {
            author = sectionRender(SECTION_AUTHOR__eBook, citation)
        }
        return author ?
            author + ' (' + edition[0] + ') ' + sectionRender(SECTION_TITLE, citation) :
            sectionRender(SECTION_TITLE, citation) + ' (' + edition[0] + ')'
    }
}

const renderDetail = (edition, pageNr) => {
    const detail = []
    if (edition[1]) {
        detail.push(edition[1])
    }
    if (pageNr) {
        detail.push(pageNr)
    }

    if (detail.length > 0) {
        return ' (' + detail.join(', ') + '). '
    }

    return '. '
}

const bookPartType = {
    id: '3',
    formatTitle: 'Del af bog',
    type: 'bookPart',
    urlSlug: 'del-af-bog',
    materialTitle: 'Trykt bog',
    materialType: MATERIAL_PART_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_PART_TITLE__bookPart,
        SECTION_PAGE_NR,
        SECTION_AUTHOR__bookPart_part,
        SECTION_EDITOR__true,
        SECTION_TITLE,
        SECTION_VERSION,
        SECTION_PUBLISHER__name
    ],
    render: function (citation) {
        let author = joinNames(sectionRender(SECTION_AUTHOR__bookPart_part, citation))
        const edition = sectionRender(SECTION_VERSION, citation)
        const publisher = sectionRender(SECTION_PUBLISHER__name, citation)
        const detail = renderDetail(edition, sectionRender(SECTION_PAGE_NR, citation))

        if (author) {
            return author + ' ('
                + edition[0] + '). ' + sectionRender(SECTION_PART_TITLE__bookPart, citation) + '. ' +
                'I: ' + joinNames(sectionRender(SECTION_EDITOR__true, citation), '') + ' (Red.), <i>' +
                sectionRender(SECTION_TITLE, citation) + '</i>' + detail +
                publisher + '.' + edition[2]
        }
        else {
            return sectionRender(SECTION_PART_TITLE__bookPart, citation) + '. ('
                + edition[0] + '). ' +
                'I: ' + joinNames(sectionRender(SECTION_EDITOR__true, citation), '') + ' (Red.), <i>' +
                sectionRender(SECTION_TITLE, citation) + '</i>' + detail +
                publisher + '.' + edition[2]
        }
    },
    sortKey: function (citation) {
        const edition = sectionRender(SECTION_VERSION, citation)
        const author = sectionRender(SECTION_AUTHOR__bookPart_part, citation)
        return author ?
            author + ' (' + edition[0] + ') ' + sectionRender(SECTION_PART_TITLE__bookPart, citation) :
            sectionRender(SECTION_PART_TITLE__bookPart, citation) + ' (' + edition[0] + ')'
    }
}

const eBookPartType = {
    id: '4',
    formatTitle: 'Del af bog',
    type: 'eBookPart',
    urlSlug: 'del-af-bog-ebog-eller-online',
    materialTitle: 'E-bog / online',
    materialType: MATERIAL_PART_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: [
        SECTION_PART_TITLE__bookPart,
        SECTION_PAGE_NR,
        SECTION_AUTHOR__bookPart_part,
        SECTION_EDITOR__true,
        SECTION_TITLE,
        SECTION_VERSION,
        SECTION_PUBLISHER__name,
        SECTION_MATERIAL_ID,
    ],
    render: function (citation) {
        let author = joinNames(sectionRender(SECTION_AUTHOR__bookPart_part, citation))
        const edition = sectionRender(SECTION_VERSION, citation)
        const location = sectionRender(SECTION_MATERIAL_ID, citation)
        const detail = renderDetail(edition, sectionRender(SECTION_PAGE_NR, citation))
        if (author) {
            return author + ' ('
                + edition[0] + '). ' + sectionRender(SECTION_PART_TITLE__bookPart, citation) + '. ' +
                'I: ' + joinNames(sectionRender(SECTION_EDITOR__true, citation), '') + ' (Red.), <i>' +
                sectionRender(SECTION_TITLE, citation) + '</i>' + detail +
                sectionRender(SECTION_PUBLISHER__name, citation) + '. ' +
                location + edition[2]
        }
        else {
            return sectionRender(SECTION_PART_TITLE__bookPart, citation) + '. ('
                + edition[0] + '). ' +
                'I: ' + sectionRender(SECTION_EDITOR__true, citation) + ' (Red.), <i>' +
                sectionRender(SECTION_TITLE, citation) + '</i>' + detail +
                sectionRender(SECTION_PUBLISHER__name, citation) + '. ' +
                location + edition[2]
        }
    },
    sortKey: bookPartType.sortKey
}

const thesisType = {
    id: '5',
    formatTitle: 'Afhandling',
    type: 'thesis',
    urlSlug: 'afhandling',
    materialTitle: 'Afhandling',
    materialType: MATERIAL_THESIS,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_THESIS_TYPES,
        SECTION_TITLE,
        SECTION_AUTHOR__thesis,
        SECTION_VERSION__release_year,
        SECTION_EDUCATION_AND_INSTITUTION__name__true,
        SECTION_MATERIAL_ID_AND_DOI,
    ],
    render: function (data) {
        const url = sectionRender(SECTION_MATERIAL_ID_AND_DOI, data)
        const institution = sectionRender(SECTION_EDUCATION_AND_INSTITUTION__name__true, data)
        return joinNames(sectionRender(SECTION_AUTHOR__thesis, data)) + ' (' +
            sectionRender(SECTION_VERSION__release_year, data) + '). <i>' +
            sectionRender(SECTION_TITLE, data) + '</i> [' +
            sectionRender(SECTION_THESIS_TYPES, data) + (url ? ', ' + institution : '') + '].' +
            (url ? '' : ' ' + sectionRender(SECTION_EDUCATION_AND_INSTITUTION__name__true, data) + '.') +
            (url ? ' ' + url : '')
    },
    sortKey: function (citation) {
        return joinNames(sectionRender(SECTION_AUTHOR__thesis, citation)) + ' (' +
            sectionRender(SECTION_VERSION__release_year, citation) + ') ' +
            sectionRender(SECTION_TITLE, citation)
    }
}

const newspaperType = {
    id: '6',
    formatTitle: 'Avisartikel',
    type: 'newspaper',
    urlSlug: 'avisartikel',
    materialTitle: 'Avisartikel',
    materialType: MATERIAL_NEWSPAPER,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__unknown_anonymous,
        SECTION_NAME_OF_SECTION_OR_APPENDIX,
        SECTION_NAME_OF_NEWSPAPER,
        SECTION_RELEASE_DATE__true,
        SECTION_PAGE_NR__list,
        SECTION_ADDTIONAL_ANNOTATIONS,
        SECTION_MATERIAL_ID__url_false,
    ],
    render: function (data) {
        const author = joinNames(sectionRender(SECTION_AUTHOR__unknown_anonymous, data))
        const url = sectionRender(SECTION_MATERIAL_ID__url_false, data)
        const date = sectionRender(SECTION_RELEASE_DATE__true, data)
        const pageNr = sectionRender(SECTION_PAGE_NR__list, data)
        let annotation = sectionRender(SECTION_ADDTIONAL_ANNOTATIONS, data)
        if (annotation) {
            annotation = ' [' + annotation + ']'
        }
        if (author) {
            return joinNames(sectionRender(SECTION_AUTHOR__unknown_anonymous, data)) + ' (' +
                date[3] + '). ' +
                sectionRender(SECTION_TITLE, data) +
                annotation + '. <i>' +
                sectionRender(SECTION_NAME_OF_NEWSPAPER, data) +
                sectionRender(SECTION_NAME_OF_SECTION_OR_APPENDIX, data) +
                '</i>' +
                (pageNr ? ', ' + pageNr : '') + '.' +
                (url ? ' ' + url : '')
        } else {
            return sectionRender(SECTION_TITLE, data) +
                annotation + '. (' +
                date[3] + '). <i>' +
                sectionRender(SECTION_NAME_OF_NEWSPAPER, data) +
                sectionRender(SECTION_NAME_OF_SECTION_OR_APPENDIX, data) +
                '</i>' +
                (pageNr ? ', ' + pageNr : '') + '.' +
                (url ? ' ' + url : '')

        }
    },
    sortKey: function (citation) {
        const date = sectionRender(SECTION_RELEASE_DATE__true, citation)
        const author = sectionRender(SECTION_AUTHOR__unknown_anonymous, citation)
        return author ?
            author + ' (' + date[0] + ') ' + sectionRender(SECTION_TITLE, citation) :
            sectionRender(SECTION_TITLE, citation) + ' (' + date[0] + ')'
    }
}

const nodeType = {
    id: '7',
    formatTitle: 'Node',
    type: 'nodeType',
    urlSlug: 'node',
    materialTitle: 'Trykt node',
    materialType: MATERIAL_NODE,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_NODE_PIECE,
        SECTION_TITLE,
        SECTION_TITLE_ORIGINAL_LANGUAGE,
        SECTION_MUSIC_COMPOSER,
        SECTION_VERSION__releaseyear_orginalyear,
        SECTION_PUBLISHER__name__false,
    ],
    render: function (data) {
        const date = sectionRender(SECTION_VERSION__releaseyear_orginalyear, data)
        const type = sectionRender(SECTION_NODE_PIECE, data)
        const composer = joinNames(sectionRender(SECTION_MUSIC_COMPOSER, data))
        const alternativeTitle = sectionRender(SECTION_TITLE_ORIGINAL_LANGUAGE, data)
        const publisher = sectionRender(SECTION_PUBLISHER__name__false, data)
        let publisherDate = publisher[1] || publisher[2] ? [publisher[1], publisher[2]].join(', ') : ''

        if (composer) {
            return composer + ' (' + date[0] + '). <i>' +
                sectionRender(SECTION_TITLE, data) + '</i>' +
                (alternativeTitle ? ' [' + alternativeTitle + ']' : '') +
                (type[1] ? ', ' + type[1] : '') +
                (type[0] ? ' [' + type[0] + ']' : '') + '.' +
                (publisher ? ' ' + publisher + '.' : '') +
                date[1]

        }
        else {
            return '<i>' + sectionRender(SECTION_TITLE, data) +
                '</i>.' +
                (alternativeTitle ? ' [' + alternativeTitle + ']' : '') +
                (type[1] ? ', ' + type[1] : '') +
                ' (' + date[0] + ').' + (type[0] ? ' [' + type[0] + '].' : '') +
                (publisher ? ' ' + publisher + '.' : '') +
                date[1]
        }
    },
    sortKey: function (citation) {
        const date = sectionRender(SECTION_VERSION__releaseyear_orginalyear, citation)
        const composer = sectionRender(SECTION_MUSIC_COMPOSER, citation)
        return composer ?
            composer + ' (' + date[0] + ') ' + sectionRender(SECTION_TITLE, citation) :
            sectionRender(SECTION_TITLE, citation) + ' (' + date[0] + ')'
    }
}

const nodeOnlineType = {
    id: '8',
    formatTitle: 'Node',
    type: 'nodeOnlineType',
    urlSlug: 'node-online',
    materialTitle: 'Online node',
    materialType: MATERIAL_NODE,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: [
        SECTION_NODE_PIECE,
        SECTION_TITLE,
        SECTION_TITLE_ORIGINAL_LANGUAGE,
        SECTION_MUSIC_COMPOSER,
        SECTION_VERSION__releaseyear_orginalyear,
        SECTION_PUBLISHER__name__false,
        SECTION_MATERIAL_ID__url_true
    ],
    render: function (data) {
        const date = sectionRender(SECTION_VERSION__releaseyear_orginalyear, data)
        const type = sectionRender(SECTION_NODE_PIECE, data)
        const composer = joinNames(sectionRender(SECTION_MUSIC_COMPOSER, data))
        const alternativeTitle = sectionRender(SECTION_TITLE_ORIGINAL_LANGUAGE, data)
        const publisher = sectionRender(SECTION_PUBLISHER__name__false, data)
        const url = sectionRender(SECTION_MATERIAL_ID__url_true, data)

        if (composer) {
            return composer + ' (' + date[0] + '). <i>' +
                sectionRender(SECTION_TITLE, data) + '</i>' +
                (alternativeTitle ? ' [' + alternativeTitle + ']' : '') +
                (type[1] ? ', ' + type[1] : '') +
                (type[0] ? ' [' + type[0] + ']' : '') + '.' +
                (publisher ? ' ' + publisher + '.' : '') +
                (url ? ' ' + url : '') +
                date[1]

        }
        else {
            return '<i>' + sectionRender(SECTION_TITLE, data) +
                '</i>.' +
                (alternativeTitle ? ' [' + alternativeTitle + ']' : '') +
                (type[1] ? ', ' + type[1] : '') +
                ' (' + date[0] + ').' + (type[0] ? ' [' + type[0] + '].' : '') +
                (publisher ? ' ' + publisher + '.' : '') +
                (url ? ' ' + url : '') +
                date[1]
        }
    },
    sortKey: nodeType.sortKey
}

const journalType = {
    id: '9',
    formatTitle: 'Tidsskriftartikel',
    type: 'journalType',
    urlSlug: 'tidsskriftartikel',
    materialTitle: 'Trykt tidsskriftartikel',
    materialType: MATERIAL_JOURNAL,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_TITLE__journal,
        SECTION_AUTHOR__unknown_anonymous,
        SECTION_YEAR_AND_NUMBER,
        SECTION_RELEASE_DATE__year__true,
        SECTION_PAGE_NR__list,
        SECTION_ADDTIONAL_ANNOTATIONS,
    ],
    render: function (citation, altNum) {
        const title = sectionRender(SECTION_TITLE__journal, citation)
        const date = altNum ?
            sectionRender(SECTION_RELEASE_DATE, citation) :
            sectionRender(SECTION_RELEASE_DATE__year__true, citation)
        const issueYear = altNum ?
            sectionRender(SECTION_YEAR_AND_NUMBER__false, citation) :
            sectionRender(SECTION_YEAR_AND_NUMBER, citation)
        const author = joinNames(sectionRender(SECTION_AUTHOR__unknown_anonymous, citation))
        const pageNr = sectionRender(SECTION_PAGE_NR__list, citation, !issueYear[1])
        let annotation = sectionRender(SECTION_ADDTIONAL_ANNOTATIONS, citation)
        if (annotation) {
            annotation = ' [' + annotation + ']'
        }
        if (author) {
            return author +
                ' (' + date[3] + '). ' + title[0] + annotation + '. <i>' + title[3] +
                (issueYear[1] ? ', ' + issueYear[1] : '') +
                '</i>' + (issueYear[2] ? (issueYear[1] ? '' : ', ') + '(' + issueYear[2] + ')' : '') +
                (pageNr ? ', ' + pageNr : '') + '.'
        }
        else {
            return title[0] + annotation + '. (' + date[3] + '). <i>' + title[3] +
                (issueYear[1] ? ', ' + issueYear[1] : '') +
                '</i>' + (issueYear[2] ? (issueYear[1] ? '' : ', ') + '(' + issueYear[2] + ')' : '') +
                (pageNr ? ', ' + pageNr : '') + '.'
        }

    },
    sortKey: function (citation) {
        const date = sectionRender(SECTION_RELEASE_DATE__year__true, citation)
        const title = sectionRender(SECTION_TITLE__journal, citation)
        const author = sectionRender(SECTION_AUTHOR__unknown_anonymous, citation)
        return author ?
            author + ' (' + date[0] + ') ' + title[0] :
            title[0] + ' (' + date[0] + ')'
    }
}

const journalOnlineType = {
    id: '10',
    formatTitle: 'Tidsskriftartikel',
    type: 'journalOnlineType',
    urlSlug: 'tidsskriftartikel-online',
    materialTitle: 'Online tidsskriftartikel',
    materialType: MATERIAL_JOURNAL,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: [
        SECTION_TITLE__journal,
        SECTION_AUTHOR__unknown_anonymous,
        SECTION_YEAR_AND_NUMBER__false,
        SECTION_RELEASE_DATE,
        SECTION_PAGE_NR__list,
        SECTION_MATERIAL_ID,
        SECTION_ADDTIONAL_ANNOTATIONS,
    ],
    render: data => {
        return journalType.render(data, true) + ' ' + sectionRender(SECTION_MATERIAL_ID, data)
    },
    sortKey: function (citation) {
        const date = sectionRender(SECTION_RELEASE_DATE, citation)
        const title = sectionRender(SECTION_TITLE__journal, citation)
        const author = sectionRender(SECTION_AUTHOR__unknown_anonymous, citation)
        return author ?
            author + ' (' + date[0] + ') ' + title[0] :
            title[0] + ' (' + date[0] + ')'
    }
}

const websiteRender = (citation, type) => {
    const date = sectionRender(SECTION_PUBLICATION_DATE, citation)
    let author = joinNames(sectionRender(SECTION_AUTHOR__unknown_anonymous, citation))
    const accessDate = sectionRender(SECTION_LOCALIZATION_DATE, citation)
    if (author) {
        return author + ' (' +
            date[3] + '). <i>' +
            sectionRender(SECTION_TITLE, citation) + '</i>' + (type ? ' [' + type + ']' : '') + '. ' +
            sectionRender(SECTION_MATERIAL_ID__all_true, citation, accessDate[3])
    }
    else {
        return '<i>' + sectionRender(SECTION_TITLE, citation) + '</i>' + (type ? ' [' + type + ']' : '') + '. (' +
            date[3] + '). ' +
            sectionRender(SECTION_MATERIAL_ID__all_true, citation, accessDate[3])
    }
}

const websiteBlogRender = (citation, type) => {
    const date = sectionRender(SECTION_PUBLICATION_DATE, citation)
    let author = joinNames(sectionRender(SECTION_AUTHOR__unknown_anonymous, citation))
    const accessDate = sectionRender(SECTION_LOCALIZATION_DATE, citation)
    if (author) {
        return author + ' (' +
            date[3] + '). ' +
            sectionRender(SECTION_TITLE, citation) + (type ? ' [' + type + ']' : '') + '. ' +
            sectionRender(SECTION_MATERIAL_ID__all_true, citation, accessDate[3], true)
    }
    else {
        return sectionRender(SECTION_TITLE, citation) + (type ? ' [' + type + ']' : '') + '. (' +
            date[3] + '). ' +
            sectionRender(SECTION_MATERIAL_ID__all_true, citation, accessDate[3], true)
    }
}

const websiteBlogPostType = {
    id: '11',
    formatTitle: 'Webside / Internetkilde',
    type: 'websiteBlogPost',
    urlSlug: 'webside-blogindlæg',
    materialTitle: 'Blogindlæg',
    materialType: MATERIAL_WEBSITE,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__unknown_anonymous,
        SECTION_PUBLICATION_DATE,
        SECTION_LOCALIZATION_DATE,
        SECTION_MATERIAL_ID__all_true,
    ],
    render: citation => websiteBlogRender(citation, null),
    sortKey: citation => {
        const date = sectionRender(SECTION_PUBLICATION_DATE, citation)
        const author = joinNames(sectionRender(SECTION_AUTHOR__unknown_anonymous, citation))
        return author ?
            author + ' (' + date[0] + ') ' + sectionRender(SECTION_TITLE, citation) :
            sectionRender(SECTION_TITLE, citation) + ' (' + date[0] + ')'
    }
}

// Multiple webside citations is identical, so a base is helpful
const website_BASE = {
    formatTitle: 'Webside / Internetkilde',
    navigationVisible: false,
    materialType: MATERIAL_WEBSITE,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: websiteBlogPostType.sections,
    sortKey: websiteBlogPostType.sortKey
}

const websiteBlogCommentType = {
    id: '12',
    type: 'websiteBlogComment',
    urlSlug: 'webside-blogkommentar',
    materialTitle: 'Blogkommentar',
    ...website_BASE,
    render: citation => websiteBlogRender(citation, null),
}

const websiteInformationType = {
    id: '14',
    type: 'websiteInformation',
    urlSlug: 'webside-med-information',
    materialTitle: 'Side på websted',
    ...website_BASE,
    render: citation => websiteRender(citation, null),
}

const websiteWikipediaRender = (citation, type) => {
    const date = sectionRender(SECTION_PUBLICATION_DATE, citation)
    let author = joinNames(sectionRender(SECTION_AUTHOR__unknown_anonymous, citation))
    const accessDate = sectionRender(SECTION_LOCALIZATION_DATE, citation)
    if (author) {
        return author + ' (' +
            date[3] + '). ' +
            sectionRender(SECTION_TITLE, citation) + (type ? ' [' + type + ']' : '') + '. I: ' +
            sectionRender(SECTION_MATERIAL_ID__all_true, citation, accessDate[3], true)
    }
    else {
        return sectionRender(SECTION_TITLE, citation) + (type ? ' [' + type + ']' : '') + '. (' +
            date[3] + '). I: ' +
            sectionRender(SECTION_MATERIAL_ID__all_true, citation, accessDate[3], true)
    }
}

const websiteWikipediaArticleType = {
    id: '16',
    type: 'websiteWikipediaArticle',
    urlSlug: 'webside-artikel-på-wikipedia',
    materialTitle: 'Artikel på Wikipedia/online leksika',
    ...website_BASE,
    render: citation => websiteWikipediaRender(citation, null),
}

const websiteOtherformatType = {
    id: '17',
    type: 'websiteOtherformat',
    urlSlug: 'webside-andet-format',
    materialTitle: 'Øvrige formater',
    formatTitle: 'Webside / Internetkilde',
    navigationVisible: false,
    materialType: MATERIAL_WEBSITE,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: [
        SECTION_DESCRIBE_FORMAT,
        SECTION_TITLE,
        SECTION_AUTHOR__unknown_anonymous,
        SECTION_PUBLICATION_DATE,
        SECTION_LOCALIZATION_DATE,
        SECTION_MATERIAL_ID__all_true,
    ],
    render: citation => {
        return websiteRender(citation, sectionRender(SECTION_DESCRIBE_FORMAT, citation))
    },
    sortKey: websiteBlogPostType.sortKey
}

const websiteReviewType = {
    id: '18',
    type: 'websiteReview',
    urlSlug: 'webside-anmeldelse',
    materialTitle: 'Anmeldelse',
    formatTitle: 'Webside / Internetkilde',
    navigationVisible: false,
    materialType: MATERIAL_WEBSITE,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__unknown_anonymous,
        SECTION_ABOUT_REVIEW,
        SECTION_PUBLICATION_DATE,
        SECTION_LOCALIZATION_DATE,
        SECTION_MATERIAL_ID__all_true,
    ],
    render: citation => {
        return websiteRender(citation, sectionRender(SECTION_ABOUT_REVIEW, citation))
    },
    sortKey: websiteBlogPostType.sortKey

}

const websiteInterviewType = {
    id: '19',
    type: 'websiteInterview',
    urlSlug: 'webside-interview',
    materialTitle: 'Interview',
    formatTitle: 'Webside / Internetkilde',
    navigationVisible: false,
    materialType: MATERIAL_WEBSITE,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__unknown_anonymous,
        SECTION_ABOUT_INTERVIEW,
        SECTION_PUBLICATION_DATE,
        SECTION_LOCALIZATION_DATE,
        SECTION_MATERIAL_ID__all_true,
    ],
    render: citation => {
        return websiteRender(citation, sectionRender(SECTION_ABOUT_INTERVIEW, citation))
    },
    sortKey: websiteBlogPostType.sortKey
}


const reportLiteratureType = {
    id: '20',
    formatTitle: 'Rapport / Grå litteratur',
    type: 'report',
    urlSlug: 'rapport-og-grå-litteratur',
    materialTitle: 'Rapport / Grå litteratur',
    materialType: MATERIAL_REPORT,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__alias,
        SECTION_RELEASE_DATE__year__true,
        SECTION_REPORT,
        SECTION_PUBLISHER_EDITOR,
        SECTION_MATERIAL_ID__false

    ],
    render: function (citation) {
        const publisher = sectionRender(SECTION_PUBLISHER_EDITOR, citation)
        return joinNames(sectionRender(SECTION_AUTHOR__alias, citation)) + ' (' +
            sectionRender(SECTION_RELEASE_DATE__year__true, citation)[3] + '). ' +
            '<i>' + sectionRender(SECTION_TITLE, citation) + '</i>' +
            sectionRender(SECTION_REPORT, citation) + '. ' +
            (publisher ? publisher + '. ' : '') +
            sectionRender(SECTION_MATERIAL_ID__false, citation);
    },
    sortKey: function (citation) {
        const date = sectionRender(SECTION_RELEASE_DATE__year__true, citation)
        const title = sectionRender(SECTION_TITLE, citation)
        const author = joinNames(sectionRender(SECTION_AUTHOR__alias, citation))
        return author ?
            author + ' (' + date[0] + ') ' + title :
            title + ' (' + date[0] + ')'
    }
}


const movieType = {
    id: '24',
    formatTitle: 'Film',
    type: 'movieType',
    urlSlug: 'film',
    materialTitle: 'Film',
    materialType: MATERIAL_MOVIE,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: true,
    sections: [
        SECTION_TITLE__movie,
        SECTION_INSTRUCTOR__unknown,
        SECTION_PRODUCER__false,
        SECTION_VERSION__release_year,
        SECTION_MOVIE_PRODUCTION__name__false,
        SECTION_MATERIAL_ID__url_false,
    ],
    render: function (citation) {
        let names = sectionRender(SECTION_INSTRUCTOR__unknown, citation)
        const producers = sectionRender(SECTION_PRODUCER__false, citation)
        const production = sectionRender(SECTION_MOVIE_PRODUCTION__name__false, citation)
        if (producers) {
            if (names) {
                names = producers.concat(names)
            } else {
                names = producers
            }
        }
        return joinNames(names) + ' (' +
            sectionRender(SECTION_VERSION__release_year, citation) + '). <i>' +
            sectionRender(SECTION_TITLE__movie, citation) + '</i> [Film]. ' +
            (production ? production + '. ' : '') +
            sectionRender(SECTION_MATERIAL_ID__url_false, citation)
    },
    sortKey: function (citation) {
        let names = joinNames(sectionRender(SECTION_PRODUCER__false, citation, false, true))
        if (!names) {
            names = joinNames(sectionRender(SECTION_INSTRUCTOR__unknown, citation, true))
        }
        return names + ' (' +
            sectionRender(SECTION_VERSION__release_year, citation) + ') ' +
            sectionRender(SECTION_TITLE__movie, citation)
    }
}

const onlineRecordingsType = {
    id: '25',
    formatTitle: 'Online optagelser',
    type: 'onlineRecordingsType',
    urlSlug: 'online-optagelser',
    materialTitle: 'Online optagelser',
    materialType: MATERIAL_OTHER_RECORDINGS,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: true,
    sections: [
        SECTION_TITLE_title,
        SECTION_TYPE_OF_RECORDINGS,
        SECTION_PUBLISHER_PERSONS,
        SECTION_RELEASE_DATE__true,
        SECTION_MATERIAL_ID__all_true,
        SECTION_ADDTIONAL_ANNOTATIONS,
    ],
    render: function (citation) {
        const date = sectionRender(SECTION_RELEASE_DATE__true, citation)
        const additional = sectionRender(SECTION_ADDTIONAL_ANNOTATIONS, citation)
        let names = joinNames(sectionRender(SECTION_PUBLISHER_PERSONS, citation))
        return names + ' ' +
            (additional ? '[' + additional + ']. ' : '') + '(' +
            date[3] + '). <i>' +
            sectionRender(SECTION_TITLE_title, citation) + '</i> [' +
            sectionRender(SECTION_TYPE_OF_RECORDINGS, citation) + ']. ' +
            sectionRender(SECTION_MATERIAL_ID__all_true, citation)
    },
    sortKey: function (citation) {
        const date = sectionRender(SECTION_RELEASE_DATE__true, citation);
        return joinNames(sectionRender(SECTION_PUBLISHER_PERSONS, citation)) + ' (' +
            date[0] + ') ' +
            sectionRender(SECTION_TITLE_title, citation)
    }
}

const audiobookType = {
    id: '36',
    formatTitle: 'Lydbog',
    type: 'audioType',
    urlSlug: 'lydbog',
    materialTitle: 'Lydbog',
    materialType: MATERIAL_SOUNDBOOK,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: true,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__all_true,
        SECTION_EDITOR,
        SECTION_PUBLISHER__name__false,
        SECTION_VERSION__releaseyear_orginalyear,
        SECTION_MATERIAL_ID__url_false
    ],
    render: function (data) {
        const year = sectionRender(SECTION_VERSION__releaseyear_orginalyear, data)
        const publisher = sectionRender(SECTION_PUBLISHER__name__false, data)
        const url = sectionRender(SECTION_MATERIAL_ID__url_false, data)
        return joinNames(sectionRender(SECTION_AUTHOR__all_true, data)) + ' (' +
            year[0] + '). <i>' +
            sectionRender(SECTION_TITLE, data) + '</i> [Lydbog].' +
            (publisher ? ' ' + publisher + '.' : '') +
            (url ? ' ' + url : '') + year[1]
    },
    sortKey: function (citation) {
        const year = sectionRender(SECTION_VERSION__releaseyear_orginalyear, citation)
        const names = sectionRender(SECTION_AUTHOR__all_true, citation)
        // Put title first if no author.
        return names ?
            names + ' (' + year[0] + ') ' + sectionRender(SECTION_TITLE, citation) :
            sectionRender(SECTION_TITLE, citation) + ' (' + year[0] + ')'
    }
}

const audioPodcastType = {
    id: '35',
    formatTitle: 'Podcast',
    type: 'audioPodcastType',
    urlSlug: 'podcast',
    materialTitle: 'Podcast',
    materialType: MATERIAL_PODCAST,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: true,
    sections: [
        SECTION_NAME_OF_PODCAST,
        SECTION_HOST,
        SECTION_PRODUCER_host_false,
        SECTION_RELEASE_DATE,
        SECTION_PUBLISHER_PERSONS__name,
        SECTION_MATERIAL_ID__url_true
    ],
    render: data => {
        const date = sectionRender(SECTION_RELEASE_DATE, data);
        const dateFormatted = (date[3] ? '(' + date[3] + '). ' : '')
        const host = sectionRender(SECTION_HOST, data, true);
        const producer = sectionRender(SECTION_PRODUCER_host_false, data, !host);

        let names = []
        if (producer) {
            // Concat ensures that the passed arguments are arrays, so
            // it doesn't matter if producer is a string.
            names = names.concat(producer)
        }
        if (host) {
            names = names.concat(host)
        }

        return joinNames(names) +
            (host || producer ? ' ' + dateFormatted : '') +
            '<i>' + sectionRender(SECTION_NAME_OF_PODCAST, data) + '</i>' +
            ' [Audiopodcast]. ' +
            (host || producer ? '' : dateFormatted) +
            sectionRender(SECTION_PUBLISHER_PERSONS__name, data) + '. ' +
            sectionRender(SECTION_MATERIAL_ID__url_true, data)
    },
    sortKey: data => {
        return sectionRender(SECTION_HOST, data) + ' (' +
            sectionRender(SECTION_RELEASE_DATE, data)[0] + ') ' +
            sectionRender(SECTION_NAME_OF_PODCAST, data)
    }
}

const musicRender = (format, author, artist, song, data, extra) => {
    const composer = joinNames(sectionRender(author, data))
    const date = sectionRender(SECTION_MUSIC_YEAR, data)
    const title = sectionRender(song ? SECTION_MUSIC_TITLE : SECTION_MUSIC_ALBUM, data)
    const artists = artist ? joinNames(sectionRender(artist, data, true), '') : ''
    const url = sectionRender(SECTION_MATERIAL_ID__url_false, data)
    const label = sectionRender(SECTION_MUSIC_RECORD__name__false, data)
    const formatSection = '[' + format + (artists ? ' indspillet af ' + artists + '' : '') + ']'

    if (composer) {
        return composer + ' ' +
            (date[0] ? '(' + date[0] + '). ' : '') +
            (song ? title[0] + ' ' + formatSection + '. På ' : '') +
            '<i>' + title[1] + '</i>' + (song ? '' : ' ' + formatSection) + '.' +
            (label ? ' ' + label + '.' : '') +
            (extra ? extra : '') +
            (url ? ' ' + url : '') +
            (date[2] ? ' (Originalværk udgivet ' + date[2] + ')' : '')
    }
    else {
        return (song ? title[0] : '<i>' + title[1] + '</i>') + ' ' +
            formatSection + '.' +
            (date[0] ? ' (' + date[0] + ').' : '') +
            (song ? ' På <i>' + title[1] + '</i>.' : '') +
            (label ? ' ' + label + '.' : '') + (extra ? extra : '') +
            (url ? ' ' + url : '') +
            (date[2] ? ' (Originalværk udgivet ' + date[2] + ')' : '')
    }

}

const musicAlbumClassic = {
    id: '41',
    formatTitle: 'Musik',
    type: 'musicAlbumClassic',
    urlSlug: 'musik-klassisk-helt-album',
    materialTitle: 'Helt album (Klassisk musik)',
    materialType: MATERIAL_MUSIC,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: true,
    sections: [
        SECTION_MUSIC_ALBUM,
        SECTION_MUSIC_COMPOSER,
        SECTION_MUSIC_ARTIST,
        SECTION_MUSIC_YEAR,
        SECTION_MUSIC_RECORD__name__false,
        SECTION_MATERIAL_ID__url_false,
    ],
    render: function (data) {
        return musicRender('Album', SECTION_MUSIC_COMPOSER, SECTION_MUSIC_ARTIST, false, data)
    },
    sortKey: function (data) {
        const title = sectionRender(SECTION_MUSIC_ALBUM, data)
        const date = sectionRender(SECTION_MUSIC_YEAR, data)
        const composer = sectionRender(SECTION_MUSIC_COMPOSER, data)
        return composer ?
            composer + ' (' + date[0] + ') ' + title[1] :
            title[1] + ' (' + date[0] + ')'

    }
}

const musicAlbumModern = {
    id: '42',
    formatTitle: 'Musik',
    type: 'musicAlbumModern',
    urlSlug: 'musik-moderne-helt-album',
    materialTitle: 'Helt album (Moderne musik)',
    materialType: MATERIAL_MUSIC,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: false,
    sections: [
        SECTION_MUSIC_ALBUM,
        SECTION_MUSIC_ARTIST__true,
        SECTION_MUSIC_YEAR,
        SECTION_MUSIC_RECORD__name__false,
        SECTION_MATERIAL_ID__url_false,
    ],
    render: function (data) {
        return musicRender('Album', SECTION_MUSIC_ARTIST__true, null, false, data)
    },
    sortKey: function (data) {
        const title = sectionRender(SECTION_MUSIC_ALBUM, data)
        const date = sectionRender(SECTION_MUSIC_YEAR, data)
        return sectionRender(SECTION_MUSIC_ARTIST__true, data) + ' (' +
            date[0] + ') ' +
            title[1]
    }
}

const musicSingleClassic = {
    id: '43',
    formatTitle: 'Musik',
    type: 'musicSingleClassic',
    urlSlug: 'musik-klassisk-enkelt-nummer',
    materialTitle: 'Enkelt nummer (Klassisk musik)',
    materialType: MATERIAL_MUSIC,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: false,
    sections: [
        SECTION_MUSIC_TITLE,
        SECTION_MUSIC_COMPOSER,
        SECTION_MUSIC_ARTIST,
        SECTION_MUSIC_YEAR,
        SECTION_MUSIC_RECORD__name__false,
        SECTION_MATERIAL_ID__url_false,
    ],
    render: function (data) {
        return musicRender('Nummer', SECTION_MUSIC_COMPOSER, SECTION_MUSIC_ARTIST, true, data)
    },
    sortKey: function (data) {
        const title = sectionRender(SECTION_MUSIC_TITLE, data)
        const date = sectionRender(SECTION_MUSIC_YEAR, data)
        const composer = sectionRender(SECTION_MUSIC_COMPOSER, data)
        return composer ?
            composer + ' (' + date[0] + ') ' + title[0] :
            title[0] + ' (' + date[0] + ')'
    }
}

const musicSingleModern = {
    id: '44',
    formatTitle: 'Musik',
    type: 'musicSingleModern',
    urlSlug: 'musik-moderne-enkelt-nummer',
    materialTitle: 'Enkelt nummer (Moderne musik)',
    materialType: MATERIAL_MUSIC,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: false,
    sections: [
        SECTION_MUSIC_TITLE,
        SECTION_MUSIC_ARTIST__true,
        SECTION_MUSIC_YEAR,
        SECTION_MUSIC_RECORD__name__false,
        SECTION_MATERIAL_ID__url_false,
    ],
    render: function (data) {
        return musicRender('Nummer', SECTION_MUSIC_ARTIST__true, null, true, data)
    },
    sortKey: function (data) {
        const title = sectionRender(SECTION_MUSIC_TITLE, data)
        const date = sectionRender(SECTION_MUSIC_YEAR, data)
        return sectionRender(SECTION_MUSIC_ARTIST__true, data) + ' (' +
            date[0] + ') ' +
            title[0]
    }
}

const visualArtworkPhysical = {
    id: '50',
    formatTitle: 'Kunstværk (foto, maleri og skulptur)',
    type: 'visualArtworkPhysical',
    urlSlug: 'kunstværk-fysisk-sted',
    materialTitle: 'På fysisk sted',
    materialType: MATERIAL_ARTWORK,
    navigationType: NAVIGATION_VISUAL,
    navigationVisible: true,
    sections: [
        SECTION_TYPE_OF_ART,
        SECTION_ART_ARTIST,
        SECTION_TITLE_title,
        SECTION_PHYSICAL_LOCATION,
        SECTION_PRODUCTION_YEAR,
    ],
    render: function (data) {
        const location = sectionRender(SECTION_PHYSICAL_LOCATION, data)
        let names = joinNames(sectionRender(SECTION_ART_ARTIST, data))
        if (names) {
            return names + ' (' +
                sectionRender(SECTION_PRODUCTION_YEAR, data) + '). <i>' +
                sectionRender(SECTION_TITLE_title, data) + '</i> [' +
                sectionRender(SECTION_TYPE_OF_ART, data) + ']. ' +
                location[0] + ', ' + location[1] + (location[2] ? ', ' + location[2] : '') + '.'
        }
        else {
            return '<i>' +
                sectionRender(SECTION_TITLE_title, data) + '</i> [' +
                sectionRender(SECTION_TYPE_OF_ART, data) + ']. (' +
                sectionRender(SECTION_PRODUCTION_YEAR, data) + '). ' +
                location[0] + ', ' + location[1] + (location[2] ? ', ' + location[2] : '') + '.'
        }
    },
    sortKey: function (data) {
        const artist = sectionRender(SECTION_ART_ARTIST, data)
        return artist ?
            artist + ' (' +
            sectionRender(SECTION_PRODUCTION_YEAR, data) + ') ' +
            sectionRender(SECTION_TITLE_title, data) :
            sectionRender(SECTION_TITLE_title, data) + ' (' +
            sectionRender(SECTION_PRODUCTION_YEAR, data) + ')'
    }
}

const visualArtworkOnline = {
    id: '51',
    formatTitle: 'Kunstværk',
    type: 'visualArtworkOnline',
    urlSlug: 'kunstværk-online',
    materialTitle: 'Online',
    materialType: MATERIAL_ARTWORK,
    navigationType: NAVIGATION_VISUAL,
    navigationVisible: false,
    sections: [
        SECTION_TYPE_OF_ART,
        SECTION_ART_ARTIST,
        SECTION_TITLE_title,
        SECTION_PRODUCTION_YEAR,
        SECTION_MATERIAL_ID__all_true,
    ],
    render: function (data) {
        let names = joinNames(sectionRender(SECTION_ART_ARTIST, data))
        if (names) {
            return names + ' (' +
                sectionRender(SECTION_PRODUCTION_YEAR, data) + '). <i>' +
                sectionRender(SECTION_TITLE_title, data) + '</i> [' +
                sectionRender(SECTION_TYPE_OF_ART, data) + ']. ' +
                sectionRender(SECTION_MATERIAL_ID__all_true, data)
        }
        else {
            return '<i>' +
                sectionRender(SECTION_TITLE_title, data) + '</i> [' +
                sectionRender(SECTION_TYPE_OF_ART, data) + ']. (' +
                sectionRender(SECTION_PRODUCTION_YEAR, data) + '). ' +
                sectionRender(SECTION_MATERIAL_ID__all_true, data)
        }
    },
    sortKey: visualArtworkPhysical.sortKey
}

const visualCartoonSerieType = {
    id: '52',
    formatTitle: 'Tegneserie',
    type: 'visualCartoonSerie',
    urlSlug: 'tegneserie',
    materialTitle: 'Tegneserie',
    materialType: MATERIAL_CARTOON_SERIE,
    navigationType: NAVIGATION_VISUAL,
    navigationVisible: true,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__unknown_anonymous,
        SECTION_VERSION__edition_release,
        SECTION_PUBLISHER__name,
        SECTION_MATERIAL_ID__url_false,
    ],
    render: function (data) {
        const edition = sectionRender(SECTION_VERSION__edition_release, data)
        const publisher = sectionRender(SECTION_PUBLISHER__name, data)
        const url = sectionRender(SECTION_MATERIAL_ID__url_false, data)
        return joinNames(sectionRender(SECTION_AUTHOR__unknown_anonymous, data)) + ' (' + edition[0] + '). <i>' +
            sectionRender(SECTION_TITLE, data) + '</i> (' + edition[1] + '). ' +
            publisher + '.' +
            (edition[2] ? edition[2] + (url ? '.' : '') : '') + (url ? ' ' + url : '')
    },
    sortKey: function (citation) {
        const edition = sectionRender(SECTION_VERSION__edition_release, citation)
        const author = sectionRender(SECTION_AUTHOR__unknown_anonymous, citation)
        return author ?
            author + ' (' + edition[0] + ') ' + sectionRender(SECTION_TITLE, citation) :
            sectionRender(SECTION_TITLE, citation) + ' (' + edition[0] + ')'
    }
}

const visualChildrenBookType = {
    id: '53',
    formatTitle: 'Børnebilledbog',
    type: 'visualChildrenBook',
    urlSlug: 'børnebilledbog',
    materialTitle: 'Børnebilledbog',
    materialType: MATERIAL_CHILDREN_BOOK,
    navigationType: NAVIGATION_VISUAL,
    navigationVisible: true,
    sections: visualCartoonSerieType.sections,
    render: visualCartoonSerieType.render,
    sortKey: visualCartoonSerieType.sortKey
}


// -----------------------------------

const programOnly = {
    id: '60',
    formatTitle: 'Program',
    type: 'programOnly',
    urlSlug: 'program',
    materialTitle: 'Program (ikke del af serie) ',
    materialType: MATERIAL_TV_PROGRAM,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: true,
    sections: [
        SECTION_TITLE_title,
        SECTION_INSTRUCTOR,
        SECTION_VERSION__release_year,
        SECTION_PROGRAM_PRODUCTION,
        SECTION_ADDTIONAL_ANNOTATIONS__true,
        SECTION_MATERIAL_ID__url_false
    ],
    render: citation => {
        const url = sectionRender(SECTION_MATERIAL_ID__url_false, citation)
        return joinNames(sectionRender(SECTION_INSTRUCTOR, citation)) + ' (' +
            sectionRender(SECTION_VERSION__release_year, citation) + '). ' +
            '<i>' +
            sectionRender(SECTION_TITLE_title, citation) + '</i> [' +
            sectionRender(SECTION_ADDTIONAL_ANNOTATIONS__true, citation) + ']. ' +
            sectionRender(SECTION_PROGRAM_PRODUCTION, citation) + '.' +
            (url ? ' ' + url : '')

    },
    sortKey: citation => {
        return joinNames(sectionRender(SECTION_INSTRUCTOR, citation, true)) + ' (' +
            sectionRender(SECTION_VERSION__release_year, citation) + ') ' +
            sectionRender(SECTION_TITLE_title, citation)
    }
}

const programSerie = {
    id: '61',
    formatTitle: 'Program',
    type: 'programSerie',
    urlSlug: 'program-serie',
    materialTitle: 'Samlet programserie',
    materialType: MATERIAL_TV_PROGRAM,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: false,
    sections: [
        SECTION_TITLE_title,
        SECTION_PRODUCER,
        SECTION_VERSION__release_year,
        SECTION_PROGRAM_PRODUCTION,
        SECTION_ADDTIONAL_ANNOTATIONS__true,
        SECTION_MATERIAL_ID__url_false
    ],
    render: citation => {
        const url = sectionRender(SECTION_MATERIAL_ID__url_false, citation)
        return joinNames(sectionRender(SECTION_PRODUCER, citation)) + ' (' +
            sectionRender(SECTION_VERSION__release_year, citation) + '). ' +
            '<i>' +
            sectionRender(SECTION_TITLE_title, citation) + '</i> [' +
            sectionRender(SECTION_ADDTIONAL_ANNOTATIONS__true, citation) + ']. ' +
            sectionRender(SECTION_PROGRAM_PRODUCTION, citation) + '.' +
            (url ? ' ' + url : '')

    },
    sortKey: citation => {
        return joinNames(sectionRender(SECTION_PRODUCER, citation, false, true)) + ' (' +
            sectionRender(SECTION_VERSION__release_year, citation) + ') ' +
            sectionRender(SECTION_TITLE_title, citation)
    }

}

const programEpisode = {
    id: '62',
    formatTitle: 'Program',
    type: 'programEpisode',
    urlSlug: 'program-episode',
    materialTitle: 'Enkeltstående episode af programserie',
    materialType: MATERIAL_TV_PROGRAM,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: false,
    sections: [
        SECTION_TITLE_serie,
        SECTION_INSTRUCTOR__with_checkbox,
        SECTION_PROGRAM_SCRIPT_WRITER,
        SECTION_PRODUCER,
        SECTION_VERSION__release_year,
        SECTION_SERIE,
        SECTION_PROGRAM_PRODUCTION,
        SECTION_ADDTIONAL_ANNOTATIONS__true,
        SECTION_MATERIAL_ID__url_false
    ],
    render: citation => {
        const instructor = sectionRender(SECTION_INSTRUCTOR__with_checkbox, citation)
        // If instructor is empty, assume scriptwriter is also instructor.
        let names = sectionRender(SECTION_PROGRAM_SCRIPT_WRITER, citation, false, (instructor ? '' : 'Instruktør'))
        const title = sectionRender(SECTION_TITLE_serie, citation)
        if (instructor) {
            names = names.concat(instructor)
        }
        const url = sectionRender(SECTION_MATERIAL_ID__url_false, citation)
        return joinNames(names) + ' (' +
            sectionRender(SECTION_VERSION__release_year, citation) + '). ' +
            title[1] + ' ' + sectionRender(SECTION_SERIE, citation) + ' [' +
            sectionRender(SECTION_ADDTIONAL_ANNOTATIONS__true, citation) + ']. I: ' +
            sectionRender(SECTION_PRODUCER, citation, false, false, true) +
            ', <i>' + title[0] + '</i>. ' +
            sectionRender(SECTION_PROGRAM_PRODUCTION, citation) + '.' +
            (url ? ' ' + url : '')

    },
    sortKey: citation => {
        const title = sectionRender(SECTION_TITLE_serie, citation)
        return sectionRender(SECTION_PROGRAM_SCRIPT_WRITER, citation, true) + ' (' +
            sectionRender(SECTION_VERSION__release_year, citation) + ') ' +
            title[0]
    }
}

const lawMaterialTypes = {
    Anordning: "AND",
    Bekendtgørelse: "BEK",
    "Betænkning til lovforslag": "BTL",
    Cirkulære: "CIR",
    Cirkulærebeskrivelse: "CIS",
    Lov: "LOV",
    Lovbekendtgørelse: "LBK",
    Skrivelse: "SKR",
    Vejledning: "VEJ"
}

const lawOnlineType = {
    id: '63',
    formatTitle: 'Lov og andre retskilder',
    type: 'lawOnline',
    urlSlug: 'lov-og-andre-retskilder',
    materialTitle: 'Online',
    materialType: MATERIAL_LAW,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_LAW_NAME,
        SECTION_LAW_ALIAS,
        SECTION_LAW_DOCUMENT_TYPE,
        SECTION_LAW_DOCUMENT_NUMBER,
        SECTION_LAW_SIGNATURE_DATE,
        SECTION_LAW_CHAPTER_PARAGRAPH,
        SECTION_LAW_MEDIA_RELEASE_YEAR,
        SECTION_LAW_URL
    ],
    render: function (citation) {
        const name = sectionRender(SECTION_LAW_NAME, citation);
        const alias = sectionRender(SECTION_LAW_ALIAS, citation);
        const materialType = lawMaterialTypes[sectionRender(SECTION_LAW_DOCUMENT_TYPE, citation)];
        const documentNumber = sectionRender(SECTION_LAW_DOCUMENT_NUMBER, citation);
        const date = sectionRender(SECTION_LAW_SIGNATURE_DATE, citation);
        const signatureDate =
            `${(date.day && date.month) ? `${date.day}/` : ""}${date.month ? `${date.month}/` : ""}${date.year ? date.year : ""}`;
        const chapterParagraph = sectionRender(SECTION_LAW_CHAPTER_PARAGRAPH, citation);
        const publisherReleaseYear = sectionRender(SECTION_LAW_MEDIA_RELEASE_YEAR, citation);
        const releaseYear = publisherReleaseYear.year;
        const publisher = publisherReleaseYear.publisher;
        const url = sectionRender(SECTION_LAW_URL, citation);

        return `${name}${alias ? ` [${alias}]` : ""}, ${materialType} nr. ${documentNumber}` +
            `${date.year ? ` af ${signatureDate}` : ""}` +
            `${chapterParagraph.chapter ? ` Kapitel ${chapterParagraph.chapter}` : ""}` +
            `${chapterParagraph.paragraph ? ` § ${chapterParagraph.paragraph}` : ""}` +
            `${publisher ? `. ${publisher}` : ""} (${releaseYear}). ${url}`;
    },
    sortKey: (citation) => {
        const name = sectionRender(SECTION_LAW_NAME, citation);
        const alias = sectionRender(SECTION_LAW_ALIAS, citation);
        const publisherReleaseYear = sectionRender(SECTION_LAW_MEDIA_RELEASE_YEAR, citation);
        const releaseYear = publisherReleaseYear.year;
        return `${name}${alias ? ` ${alias}` : ""} ${releaseYear}`;
    }
}

const lawPrintedType = {
    id: '64',
    formatTitle: 'Lov og andre retskilder',
    type: 'lawPrinted',
    urlSlug: 'lov-og-andre-retskilder-trykt',
    materialTitle: 'Trykt',
    materialType: MATERIAL_LAW,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: [
        SECTION_LAW_NAME,
        SECTION_LAW_ALIAS,
        SECTION_LAW_DOCUMENT_TYPE,
        SECTION_LAW_DOCUMENT_NUMBER,
        SECTION_LAW_SIGNATURE_DATE,
        SECTION_LAW_CHAPTER_PARAGRAPH_PAGE,
        SECTION_LAW_MEDIA_DEPARTMENT,
        SECTION_LAW_RELEASE_YEAR
    ],
    render: function (citation) {
        const name = sectionRender(SECTION_LAW_NAME, citation);
        const alias = sectionRender(SECTION_LAW_ALIAS, citation);
        const materialType = lawMaterialTypes[sectionRender(SECTION_LAW_DOCUMENT_TYPE, citation)];
        const documentNumber = sectionRender(SECTION_LAW_DOCUMENT_NUMBER, citation);
        const date = sectionRender(SECTION_LAW_SIGNATURE_DATE, citation);
        const signatureDate =
            `${(date.day && date.month) ? `${date.day}/` : ""}${date.month ? `${date.month}/` : ""}${date.year ? date.year : ""}`;
        const chapterParagraphPage = sectionRender(SECTION_LAW_CHAPTER_PARAGRAPH_PAGE, citation);
        const releaseYear = sectionRender(SECTION_LAW_RELEASE_YEAR, citation);
        const publishingMedia = sectionRender(SECTION_LAW_MEDIA_DEPARTMENT, citation);

        return `${name}${alias ? ` [${alias}]` : ""}, ${materialType} nr. ${documentNumber}` +
            `${date.year ? ` af ${signatureDate}` : ""}${chapterParagraphPage.chapter ? ` Kapitel ${chapterParagraphPage.chapter}` : ""}` +
            `${chapterParagraphPage.paragraph ? ` § ${chapterParagraphPage.paragraph}` : ""}` +
            `${`. ${publishingMedia}`}${chapterParagraphPage.page ? `, s.${chapterParagraphPage.page}` : ""} (${releaseYear})`;
    },
    sortKey: citation => {
        const name = sectionRender(SECTION_LAW_NAME, citation);
        const alias = sectionRender(SECTION_LAW_ALIAS, citation);
        const releaseYear = sectionRender(SECTION_LAW_RELEASE_YEAR, citation);
        const publishingMedia = sectionRender(SECTION_LAW_MEDIA_DEPARTMENT, citation);
        return `${name}${alias ? ` ${alias}` : ""} ${releaseYear} ${publishingMedia}`;
    }
}

const AIType = {
    id: '65',
    formatTitle: 'AI',
    type: 'ai',
    urlSlug: 'ai',
    materialTitle: 'AI',
    materialType: MATERIAL_AI,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_COMPANY,
        SECTION_LANGUAGE_MODEL,
        SECTION_DESCRIPTION,
        SECTION_URL
    ],
    render: function (citation) {
        const company = sectionRender(SECTION_COMPANY, citation);
        const model = sectionRender(SECTION_LANGUAGE_MODEL, citation);
        const description = sectionRender(SECTION_DESCRIPTION, citation);
        const url = sectionRender(SECTION_URL, citation);
        return `${company}. (${model.year}). <i>${model.name}</i>${model.version ? ` (${model.version})` : ""}${description ? ` [${description}]` : ""}. ${url}`;
    },
    sortKey: function (citation) {
        const company = sectionRender(SECTION_COMPANY, citation);
        const model = sectionRender(SECTION_LANGUAGE_MODEL, citation);
        const url = sectionRender(SECTION_URL, citation);
        return `${company} ${model.year} ${model.name} ${url}`;
    }
}

// -----------------------------------


const citationTypes = [
    AIType,
    audiobookType,
    audioPodcastType,
    bookPartType,
    bookType,
    eBookPartType,
    eBookType,
    journalOnlineType,
    journalType,
    lawOnlineType,
    lawPrintedType,
    movieType,
    musicAlbumClassic,
    musicAlbumModern,
    musicSingleClassic,
    musicSingleModern,
    newspaperType,
    nodeOnlineType,
    nodeType,
    onlineRecordingsType,
    programEpisode,
    programOnly,
    programSerie,
    reportLiteratureType,
    thesisType,
    visualArtworkOnline,
    visualArtworkPhysical,
    visualCartoonSerieType,
    visualChildrenBookType,
    websiteBlogCommentType,
    websiteBlogPostType,
    websiteInformationType,
    websiteInterviewType,
    websiteOtherformatType,
    websiteReviewType,
    websiteWikipediaArticleType,
]

export default citationTypes
