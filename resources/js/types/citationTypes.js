import { NAVIGATION_MENU_TYPES, MATERIAL_TYPES } from "./navigationTypes";
import { SECTIONS_TYPES, joinNames } from "./sectionsTypes";

const {
    SECTION_AUTHOR__all_true,
    SECTION_AUTHOR__eBook,
    SECTION_AUTHOR__thesis,
    SECTION_AUTHOR__bookPart_part,
    SECTION_AUTHOR__unknown_anonymous,
    SECTION_VERSION__edition_release,
    SECTION_VERSION,
    SECTION_VERSION__release_year,
    SECTION_VERSION__releaseyear_orginalyear,
    SECTION_EDITOR,
    SECTION_EDITOR__true,
    SECTION_TITLE,
    SECTION_TITLE__movie,
    SECTION_TITLE_title,
    SECTION_TITLE__journal,
    SECTION_TITLE_ORIGINAL_LANGUAGE,
    SECTION_PART_TITLE__bookPart,
    SECTION_PUBLISHER,
    SECTION_PUBLISHER__eBook,
    SECTION_PUBLISHER__thesis,
    SECTION_PUBLISHER__all_true,
    SECTION_PUBLISHER__all_false,
    SECTION_PUBLISHER__name,
    SECTION_PUBLISHER__name__false,
    SECTION_PUBLISHER_PERSONS,
    SECTION_MATERIAL_ID,
    SECTION_MATERIAL_ID__url_false,
    SECTION_MATERIAL_ID__url_true,
    SECTION_PAGE_NR,
    SECTION_PAGE_NR__list,
    SECTION_PAGE_NR__true,
    SECTION_EDUCATION_AND_INSTITUTION,
    SECTION_EDUCATION_AND_INSTITUTION__name__false,
    SECTION_NAME_OF_SECTION_OR_APPENDIX,
    SECTION_NAME_OF_NEWSPAPER,
    SECTION_RELEASE_DATE,
    SECTION_RELEASE_DATE__year,
    SECTION_RELEASE_DATE__true,
    SECTION_LOCALIZATION_DATE,
    SECTION_PUBLICATION_DATE,
    SECTION_ADDTIONAL_ANNOTATIONS,
    SECTION_ADDTIONAL_ANNOTATIONS__true,
    SECTION_MOVIE_PRODUCTION,
    SECTION_MOVIE_PRODUCTION__name__false,
    SECTION_INSTRUCTOR,
    SECTION_PRODUCER,
    SECTION_PRODUCER__false,
    SECTION_PRODUCER_host_false,
    SECTION_MUSIC_COMPOSER,
    SECTION_MUSIC_RECORD,
    SECTION_MUSIC_RECORD__name__false,
    SECTION_MUSIC_TITLE,
    SECTION_MUSIC_ARTIST,
    SECTION_MUSIC_SONG_WRITER,
    SECTION_MUSIC_YEAR,
    SECTION_MUSIC_YEAR__copyright_true,
    SECTION_DESCRIBE_FORMAT,
    SECTION_ABOUT_REVIEW,
    SECTION_ABOUT_INTERVIEW,
    SECTION_PHYSICAL_LOCATION,
    SECTION_TYPE_OF_ART,
    SECTION_PRODUCTION_YEAR,
    SECTION_THESIS_TYPES,
    SECTION_YEAR_AND_NUMBER,
    SECTION_NODE_PIECE,
    SECTION_ART_ARTIST,
    SECTION_PROGRAM_PRODUCTION,
    SECTION_PROGRAM_SCRIPT_WRITER,
    SECTION_SERIE,
    SECTION_ORGANIZER,
    SECTION_NAME_OF_PODCAST,
    SECTION_HOST__false,
    SECTION_TITLE_serie,
    SECTION_TYPE_OF_RECORDINGS
} = SECTIONS_TYPES;

const {
    NAVIGATION_IMAGERY,
    NAVIGATION_AUDIBLE,
    NAVIGATION_TEXT,
    NAVIGATION_VISUAL
} = NAVIGATION_MENU_TYPES;

const {
    MATERIAL_BOOK,
    MATERIAL_PART_BOOK,
    MATERIAL_THESIS,
    MATERIAL_NEWSPAPER,
    MATERIAL_MOVIE,
    MATERIAL_SOUNDBOOK,
    MATERIAL_MUSIC,
    MATERIAL_WEBSITE,
    MATERIAL_CARTOON_SERIE,
    MATERIAL_CHILDREN_BOOK,
    MATERIAL_ARTWORK,
    MATERIAL_JOURNAL,
    MATERIAL_NODE,
    MATERIAL_TV_PROGRAM,
    MATERIAL_PODCAST,
    MATERIAL_OTHER_RECORDINGS
} = MATERIAL_TYPES;

/*
const bibType = {
    id                  => id for bibliography type
    formatTitle         => danish title visible in Banner and Navigation
    type                => type of bibliography
    urlSlug             => slug getting showed in the url
    materialTitle       => format title visible in Banner dropdown
    materialType        => which bibliograpies should be grouped on the /create page
    navigationType      => which menu section in the navigation the bibliography reside
    navigationVisible   => whether the bibliography should be visbile
    sections            => which sections a citation consist of
}
*/

const sectionRender = (section, citation, ...rest) => {
    const data = citation[section.keyName] || {};

    if (typeof section.render === "undefined") {
        throw "No render for " + section.keyName;
    }

    return section.render(data, ...rest);
};

export const citationsSort = bibliogrophy => {
    return bibliogrophy.sort((a, b) => {
        // Replace comma and dash with space so they sort above alpha-numerics.
        return a.sortKey
            .replace(/[,-]/, " ")
            .localeCompare(b.sortKey.replace(/[,-]/, " "));
    });
};

const bookType = {
    id: "1",
    formatTitle: "Bog",
    type: "book",
    urlSlug: "bog",
    materialTitle: "Trykt bog",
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
    render: function(citation) {
        let author = joinNames(
            sectionRender(SECTION_AUTHOR__all_true, citation)
        );
        if (!author) {
            let editor = joinNames(
                sectionRender(SECTION_EDITOR, citation, true)
            );
            if (editor) {
                author = editor + " (Red.).";
            }
        }
        const edition = sectionRender(
            SECTION_VERSION__edition_release,
            citation
        );
        const editionRender = edition[1] ? " (" + edition[1] + ")" : "";
        const publisher = sectionRender(SECTION_PUBLISHER, citation);
        if (!author) {
            // Special case for neither author nor editor.
            return (
                "<i>" +
                sectionRender(SECTION_TITLE, citation) +
                "</i>. (" +
                edition[0] +
                ")" +
                (editionRender ? "." + editionRender : "") +
                ". " +
                publisher +
                "." +
                edition[2]
            );
        } else {
            return (
                author +
                " (" +
                edition[0] +
                "). " +
                "<i>" +
                sectionRender(SECTION_TITLE, citation) +
                "</i>" +
                editionRender +
                ". " +
                publisher +
                "." +
                edition[2]
            );
        }
    },
    sortKey: function(citation) {
        const edition = sectionRender(
            SECTION_VERSION__edition_release,
            citation
        );
        return (
            sectionRender(SECTION_AUTHOR__all_true, citation) +
            " (" +
            edition[0] +
            ") " +
            sectionRender(SECTION_TITLE, citation)
        );
    }
};

const eBookType = {
    id: "2",
    formatTitle: "Bog",
    type: "eBook",
    urlSlug: "ebog-eller-online",
    materialTitle: "E-bog / online",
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
    render: function(citation) {
        let author = joinNames(sectionRender(SECTION_AUTHOR__eBook, citation));
        if (!author) {
            author =
                joinNames(sectionRender(SECTION_EDITOR, citation, true)) +
                " (Red.).";
        }
        const edition = sectionRender(SECTION_VERSION, citation);
        const editionRender = edition[1] ? " (" + edition[1] + ")" : "";
        return (
            author +
            " (" +
            edition[0] +
            "). <i>" +
            sectionRender(SECTION_TITLE, citation) +
            "</i>" +
            editionRender +
            ". " +
            sectionRender(SECTION_MATERIAL_ID, citation) +
            edition[2]
        );
    },
    sortKey: function(citation) {
        const edition = sectionRender(SECTION_VERSION, citation);
        return (
            sectionRender(SECTION_AUTHOR__eBook, citation) +
            " (" +
            edition[0] +
            ") " +
            sectionRender(SECTION_TITLE, citation)
        );
    }
};

const renderDetail = (edition, pageNr) => {
    const detail = [];
    if (edition[1]) {
        detail.push(edition[1]);
    }
    if (pageNr) {
        detail.push(pageNr);
    }

    if (detail.length > 0) {
        return " (" + detail.join(", ") + "). ";
    }

    return "";
};

const bookPartType = {
    id: "3",
    formatTitle: "Del af bog",
    type: "bookPart",
    urlSlug: "del-af-bog",
    materialTitle: "Trykt bog",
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
    render: function(citation) {
        let author = joinNames(
            sectionRender(SECTION_AUTHOR__bookPart_part, citation)
        );
        const edition = sectionRender(SECTION_VERSION, citation);
        const publisher = sectionRender(SECTION_PUBLISHER, citation);
        const detail = renderDetail(
            edition,
            sectionRender(SECTION_PAGE_NR, citation)
        );

        if (author) {
            return (
                author +
                " (" +
                edition[0] +
                "). " +
                sectionRender(SECTION_PART_TITLE__bookPart, citation) +
                ". " +
                "I: " +
                joinNames(sectionRender(SECTION_EDITOR__true, citation)) +
                " (Red.), <i>" +
                sectionRender(SECTION_TITLE, citation) +
                "</i>" +
                detail +
                publisher +
                "." +
                edition[2]
            );
        } else {
            return (
                sectionRender(SECTION_PART_TITLE__bookPart, citation) +
                ". (" +
                edition[0] +
                "). " +
                "I: " +
                joinNames(sectionRender(SECTION_EDITOR__true, citation)) +
                " (Red.), <i>" +
                sectionRender(SECTION_TITLE, citation) +
                "</i>" +
                detail +
                publisher +
                "." +
                edition[2]
            );
        }
    },
    sortKey: function(citation) {
        const edition = sectionRender(SECTION_VERSION, citation);
        return (
            sectionRender(SECTION_AUTHOR__bookPart_part, citation) +
            " (" +
            edition[0] +
            ") " +
            sectionRender(SECTION_PART_TITLE__bookPart, citation)
        );
    }
};

const eBookPartType = {
    id: "4",
    formatTitle: "Del af bog",
    type: "eBookPart",
    urlSlug: "del-af-bog-ebog-eller-online",
    materialTitle: "E-bog / online",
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
        SECTION_MATERIAL_ID
    ],
    render: function(citation) {
        let author = joinNames(
            sectionRender(SECTION_AUTHOR__bookPart_part, citation)
        );
        const edition = sectionRender(SECTION_VERSION, citation);
        const location = sectionRender(SECTION_MATERIAL_ID, citation);
        const detail = renderDetail(
            edition,
            sectionRender(SECTION_PAGE_NR, citation)
        );
        if (author) {
            return (
                author +
                " (" +
                edition[0] +
                "). " +
                sectionRender(SECTION_PART_TITLE__bookPart, citation) +
                ". " +
                "I: " +
                joinNames(sectionRender(SECTION_EDITOR__true, citation)) +
                " (Red.), <i>" +
                sectionRender(SECTION_TITLE, citation) +
                "</i>" +
                detail +
                location +
                edition[2]
            );
        } else {
            return (
                sectionRender(SECTION_PART_TITLE__bookPart, citation) +
                ". (" +
                edition[0] +
                "). " +
                "I: " +
                sectionRender(SECTION_EDITOR__true, citation) +
                " (Red.), <i>" +
                sectionRender(SECTION_TITLE, citation) +
                "</i>" +
                detail +
                location +
                edition[2]
            );
        }
    },
    sortKey: bookPartType.sortKey
};

const thesisType = {
    id: "5",
    formatTitle: "Afhandling",
    type: "thesis",
    urlSlug: "afhandling",
    materialTitle: "Afhandling",
    materialType: MATERIAL_THESIS,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_THESIS_TYPES,
        SECTION_TITLE,
        SECTION_AUTHOR__thesis,
        SECTION_VERSION__release_year,
        SECTION_EDUCATION_AND_INSTITUTION__name__false,
        SECTION_MATERIAL_ID
    ],
    render: function(data) {
        return (
            joinNames(sectionRender(SECTION_AUTHOR__thesis, data)) +
            " (" +
            sectionRender(SECTION_VERSION__release_year, data) +
            "). <i>" +
            sectionRender(SECTION_TITLE, data) +
            "</i> (" +
            sectionRender(SECTION_THESIS_TYPES, data) +
            "). " +
            sectionRender(SECTION_EDUCATION_AND_INSTITUTION, data) +
            ". " +
            sectionRender(SECTION_MATERIAL_ID, data)
        );
    },
    sortKey: function(citation) {
        return (
            sectionRender(SECTION_AUTHOR__thesis, citation) +
            " (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            ") " +
            sectionRender(SECTION_TITLE, citation)
        );
    }
};

const newspaperType = {
    id: "6",
    formatTitle: "Avisartikel",
    type: "newspaper",
    urlSlug: "avisartikel",
    materialTitle: "Avisartikel",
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
        SECTION_MATERIAL_ID__url_false
    ],
    render: function(data) {
        const url = sectionRender(SECTION_MATERIAL_ID__url_false, data);
        const date = sectionRender(SECTION_RELEASE_DATE__true, data);
        const pageNr = sectionRender(SECTION_PAGE_NR__list, data);
        let annotation = sectionRender(SECTION_ADDTIONAL_ANNOTATIONS, data);
        if (annotation) {
            annotation = " [" + annotation + "]";
        }
        return (
            joinNames(sectionRender(SECTION_AUTHOR__unknown_anonymous, data)) +
            " (" +
            date[3] +
            "). " +
            sectionRender(SECTION_TITLE, data) +
            annotation +
            ". <i>" +
            sectionRender(SECTION_NAME_OF_NEWSPAPER, data) +
            sectionRender(SECTION_NAME_OF_SECTION_OR_APPENDIX, data) +
            "</i>" +
            (pageNr ? ", " + pageNr : "") +
            (url ? ". " + url : "")
        );
    },
    sortKey: function(citation) {
        const date = sectionRender(SECTION_RELEASE_DATE__true, citation);
        return (
            sectionRender(SECTION_AUTHOR__unknown_anonymous, citation) +
            " (" +
            date[0] +
            ") " +
            sectionRender(SECTION_TITLE, citation)
        );
    }
};

const nodeType = {
    id: "7",
    formatTitle: "Node",
    type: "nodeType",
    urlSlug: "node",
    materialTitle: "Trykt node",
    materialType: MATERIAL_NODE,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_NODE_PIECE,
        SECTION_TITLE,
        SECTION_TITLE_ORIGINAL_LANGUAGE,
        SECTION_MUSIC_COMPOSER,
        SECTION_VERSION__releaseyear_orginalyear,
        SECTION_PUBLISHER__name__false
    ],
    render: function(data) {
        const date = sectionRender(
            SECTION_VERSION__releaseyear_orginalyear,
            data
        );
        const type = sectionRender(SECTION_NODE_PIECE, data);
        const composer = joinNames(sectionRender(SECTION_MUSIC_COMPOSER, data));
        const alternativeTitle = sectionRender(
            SECTION_TITLE_ORIGINAL_LANGUAGE,
            data
        );
        const publisher = sectionRender(SECTION_PUBLISHER__all_false, data);
        let publisherDate =
            publisher[1] || publisher[2]
                ? [publisher[1], publisher[2]].join(", ")
                : "";

        if (composer) {
            return (
                composer +
                " (" +
                date[0] +
                "). <i>" +
                sectionRender(SECTION_TITLE, data) +
                "</i>" +
                (alternativeTitle ? " [" + alternativeTitle + "]" : "") +
                (type[1] ? ", " + type[1] : "") +
                (type[0] ? " [" + type[0] + "]" : "") +
                "." +
                (publisher ? " " + publisher + "." : "") +
                date[1]
            );
        } else {
            return (
                "<i>" +
                sectionRender(SECTION_TITLE, data) +
                "</i>." +
                (alternativeTitle ? " [" + alternativeTitle + "]" : "") +
                (type[1] ? ", " + type[1] : "") +
                " (" +
                date[0] +
                ")." +
                (type[0] ? " [" + type[0] + "]." : "") +
                (publisher ? " " + publisher + "." : "") +
                date[1]
            );
        }
    },
    sortKey: function(citation) {
        const date = sectionRender(
            SECTION_VERSION__releaseyear_orginalyear,
            citation
        );
        return (
            sectionRender(SECTION_MUSIC_COMPOSER, citation) +
            " (" +
            date[0] +
            ") " +
            sectionRender(SECTION_TITLE, citation)
        );
    }
};

const nodeOnlineType = {
    id: "8",
    formatTitle: "Node",
    type: "nodeOnlineType",
    urlSlug: "node-online",
    materialTitle: "Online node",
    materialType: MATERIAL_NODE,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: [
        SECTION_NODE_PIECE,
        SECTION_TITLE,
        SECTION_TITLE_ORIGINAL_LANGUAGE,
        SECTION_MUSIC_COMPOSER,
        SECTION_VERSION__releaseyear_orginalyear,
        SECTION_PUBLISHER__all_false,
        SECTION_MATERIAL_ID__url_true
    ],
    render: function(data) {
        const date = sectionRender(
            SECTION_VERSION__releaseyear_orginalyear,
            data
        );
        const type = sectionRender(SECTION_NODE_PIECE, data);
        const composer = joinNames(sectionRender(SECTION_MUSIC_COMPOSER, data));
        const alternativeTitle = sectionRender(
            SECTION_TITLE_ORIGINAL_LANGUAGE,
            data
        );
        const publisher = sectionRender(SECTION_PUBLISHER__all_false, data);
        let publisherDate =
            publisher[1] || publisher[2]
                ? [publisher[1], publisher[2]].join(", ")
                : "";
        const url = sectionRender(SECTION_MATERIAL_ID__url_true, data);

        if (composer) {
            return (
                composer +
                " (" +
                date[0] +
                "). <i>" +
                sectionRender(SECTION_TITLE, data) +
                "</i>" +
                (alternativeTitle ? " [" + alternativeTitle + "]" : "") +
                (type[1] ? ", " + type[1] : "") +
                (type[0] ? " [" + type[0] + "]" : "") +
                "." +
                (publisher ? " " + publisher + "." : "") +
                (url ? " " + url : "") +
                date[1]
            );
        } else {
            return (
                "<i>" +
                sectionRender(SECTION_TITLE, data) +
                "</i>." +
                (alternativeTitle ? " [" + alternativeTitle + "]" : "") +
                (type[1] ? ", " + type[1] : "") +
                " (" +
                date[0] +
                ")." +
                (type[0] ? " [" + type[0] + "]." : "") +
                (publisher ? " " + publisher + "." : "") +
                (url ? " " + url : "") +
                date[1]
            );
        }
    },
    sortKey: nodeType.sortKey
};

const journalType = {
    id: "9",
    formatTitle: "Tidsskriftartikel",
    type: "journalType",
    urlSlug: "tidsskriftartikel",
    materialTitle: "Trykt tidsskriftartikel",
    materialType: MATERIAL_JOURNAL,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_TITLE__journal,
        SECTION_AUTHOR__unknown_anonymous,
        SECTION_YEAR_AND_NUMBER,
        SECTION_RELEASE_DATE,
        SECTION_PAGE_NR__list,
        SECTION_ADDTIONAL_ANNOTATIONS
    ],
    render: function(citation) {
        const title = sectionRender(SECTION_TITLE__journal, citation);
        const date = sectionRender(SECTION_RELEASE_DATE, citation);
        const issueYear = sectionRender(SECTION_YEAR_AND_NUMBER, citation);
        const author = joinNames(
            sectionRender(SECTION_AUTHOR__unknown_anonymous, citation)
        );
        const pageNr = sectionRender(
            SECTION_PAGE_NR__list,
            citation,
            !issueYear[1]
        );
        let annotation = sectionRender(SECTION_ADDTIONAL_ANNOTATIONS, citation);
        if (annotation) {
            annotation = " [" + annotation + "]";
        }
        if (author) {
            return (
                author +
                " (" +
                date[3] +
                "). " +
                title[0] +
                annotation +
                ". <i>" +
                title[3] +
                ", " +
                issueYear[0] +
                (pageNr ? ", " + pageNr : "") +
                "."
            );
        } else {
            return (
                title[0] +
                annotation +
                ". (" +
                date[3] +
                "). <i>" +
                title[3] +
                ", " +
                issueYear[0] +
                (pageNr ? ", " + pageNr : "") +
                "."
            );
        }
    },
    sortKey: function(citation) {
        const date = sectionRender(SECTION_RELEASE_DATE, citation);
        const title = sectionRender(SECTION_TITLE__journal, citation);
        return (
            sectionRender(SECTION_AUTHOR__unknown_anonymous, citation) +
            " (" +
            date[0] +
            ") " +
            title[0]
        );
    }
};

const journalOnlineType = {
    id: "10",
    formatTitle: "Tidsskriftartikel",
    type: "journalOnlineType",
    urlSlug: "tidsskriftartikel-online",
    materialTitle: "Online tidsskriftartikel",
    materialType: MATERIAL_JOURNAL,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: [
        SECTION_TITLE__journal,
        SECTION_AUTHOR__unknown_anonymous,
        SECTION_YEAR_AND_NUMBER,
        SECTION_RELEASE_DATE,
        SECTION_PAGE_NR__list,
        SECTION_MATERIAL_ID,
        SECTION_ADDTIONAL_ANNOTATIONS
    ],
    render: data => {
        return (
            journalType.render(data) +
            " " +
            sectionRender(SECTION_MATERIAL_ID, data)
        );
    },
    sortKey: journalType.sortKey
};

const websiteRender = (citation, type) => {
    const date = sectionRender(SECTION_PUBLICATION_DATE, citation);
    const author = joinNames(
        sectionRender(SECTION_AUTHOR__unknown_anonymous, citation)
    );
    const accessDate = sectionRender(SECTION_LOCALIZATION_DATE, citation);
    if (author) {
        return (
            author +
            " (" +
            date[3] +
            "). <i>" +
            sectionRender(SECTION_TITLE, citation) +
            "</i>" +
            (type ? " [" + type + "]" : "") +
            ". " +
            sectionRender(
                SECTION_MATERIAL_ID__url_true,
                citation,
                accessDate[3]
            )
        );
    } else {
        return (
            "<i>" +
            sectionRender(SECTION_TITLE, citation) +
            "</i>" +
            (type ? " [" + type + "]" : "") +
            ". (" +
            date[3] +
            "). " +
            sectionRender(
                SECTION_MATERIAL_ID__url_true,
                citation,
                accessDate[3]
            )
        );
    }
};

const websiteBlogPostType = {
    id: "11",
    formatTitle: "Webside / Internetkilde",
    type: "websiteBlogPost",
    urlSlug: "webside-blog-post",
    materialTitle: "Blog post",
    materialType: MATERIAL_WEBSITE,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__unknown_anonymous,
        SECTION_PUBLICATION_DATE,
        SECTION_LOCALIZATION_DATE,
        SECTION_MATERIAL_ID__url_true
    ],
    render: citation => websiteRender(citation, null),
    sortKey: citation => {
        const date = sectionRender(SECTION_PUBLICATION_DATE, citation);
        return (
            joinNames(
                sectionRender(SECTION_AUTHOR__unknown_anonymous, citation)
            ) +
            " (" +
            date[0] +
            ") " +
            sectionRender(SECTION_TITLE, citation)
        );
    }
};

// Multiple webside citations is identical, so a base is helpful
const website_BASE = {
    formatTitle: "Webside / Internetkilde",
    navigationVisible: false,
    materialType: MATERIAL_WEBSITE,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: websiteBlogPostType.sections,
    sortKey: websiteBlogPostType.sortKey
};

const websiteBlogCommentType = {
    id: "12",
    type: "websiteBlogComment",
    urlSlug: "webside-blog-kommentar",
    materialTitle: "Blog kommentar",
    ...website_BASE,
    render: citation => websiteRender(citation, null)
};

const websiteInformationType = {
    id: "14",
    type: "websiteInformation",
    urlSlug: "webside-med-information",
    materialTitle: "Information på en webside",
    ...website_BASE,
    render: citation => websiteRender(citation, null)
};

const websitePressReleaseType = {
    id: "15",
    type: "websitePressRelease",
    urlSlug: "webside-pressemeddelse",
    materialTitle: "Pressemeddelse",
    ...website_BASE,
    render: citation => websiteRender(citation, "Pressemeddelelse")
};

const websiteWikipediaArticleType = {
    id: "16",
    type: "websiteWikipediaArticle",
    urlSlug: "webside-wikipedia-artikel",
    materialTitle: "Wikipedia artikel",
    ...website_BASE,
    render: citation => websiteRender(citation, null)
};

const websiteOtherformatType = {
    id: "17",
    type: "websiteOtherformat",
    urlSlug: "webside-andet-format",
    materialTitle: "Andet format",
    formatTitle: "Webside / Internetkilde",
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
        SECTION_MATERIAL_ID__url_true
    ],
    render: citation => {
        return websiteRender(
            citation,
            sectionRender(SECTION_DESCRIBE_FORMAT, citation)
        );
    },
    sortKey: websiteBlogPostType.sortKey
};

const websiteReviewType = {
    id: "17",
    type: "websiteReview",
    urlSlug: "webside-anmeldelse",
    materialTitle: "Anmeldelse",
    formatTitle: "Webside / Internetkilde",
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
        SECTION_MATERIAL_ID__url_true
    ],
    render: citation => {
        return websiteRender(
            citation,
            sectionRender(SECTION_ABOUT_REVIEW, citation)
        );
    },
    sortKey: websiteBlogPostType.sortKey
};

const websiteInterviewType = {
    id: "17",
    type: "websiteInterview",
    urlSlug: "webside-interview",
    materialTitle: "Interview",
    formatTitle: "Webside / Internetkilde",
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
        SECTION_MATERIAL_ID__url_true
    ],
    render: citation => {
        return websiteRender(
            citation,
            sectionRender(SECTION_ABOUT_INTERVIEW, citation)
        );
    },
    sortKey: websiteBlogPostType.sortKey
};

const movieBlurayType = {
    id: "21",
    formatTitle: "Film",
    type: "movieBluray",
    urlSlug: "film-bluray",
    materialTitle: "Bluray",
    materialType: MATERIAL_MOVIE,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: true,
    sections: [
        SECTION_TITLE__movie,
        SECTION_INSTRUCTOR,
        SECTION_PRODUCER,
        SECTION_VERSION__release_year,
        SECTION_MOVIE_PRODUCTION__name__false,
        SECTION_MATERIAL_ID__url_false
    ],
    render: function(citation) {
        const instructor = sectionRender(SECTION_INSTRUCTOR, citation);
        return (
            sectionRender(SECTION_PRODUCER, citation, !instructor) +
            (instructor ? " & " + instructor : "") +
            ". (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            "). <i>" +
            sectionRender(SECTION_TITLE__movie, citation) +
            "</i> [Blu-ray]. " +
            sectionRender(SECTION_MOVIE_PRODUCTION, citation) +
            "."
        );
    },
    sortKey: function(citation) {
        return (
            sectionRender(SECTION_PRODUCER, citation, false, true) +
            " (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            ") " +
            sectionRender(SECTION_TITLE__movie, citation)
        );
    }
};

const movieDvdType = {
    id: "22",
    formatTitle: "Film",
    type: "movieDvd",
    urlSlug: "film-dvd",
    materialTitle: "Dvd",
    materialType: MATERIAL_MOVIE,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: false,
    sections: movieBlurayType.sections,
    render: function(citation) {
        const instructor = sectionRender(SECTION_INSTRUCTOR, citation);
        return (
            sectionRender(SECTION_PRODUCER, citation, !instructor) +
            (instructor ? " & " + instructor : "") +
            ". (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            "). <i>" +
            sectionRender(SECTION_TITLE__movie, citation) +
            "</i> [DVD]. " +
            sectionRender(SECTION_MOVIE_PRODUCTION, citation) +
            "."
        );
    },
    sortKey: movieBlurayType.sortKey
};

const movieStreamingType = {
    id: "23",
    formatTitle: "Film",
    type: "movieStreaming",
    urlSlug: "film-streaming",
    materialTitle: "Streaming",
    materialType: MATERIAL_MOVIE,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: false,
    sections: [
        SECTION_TITLE__movie,
        SECTION_INSTRUCTOR,
        SECTION_PRODUCER,
        SECTION_VERSION__release_year,
        SECTION_MOVIE_PRODUCTION__name__false,
        SECTION_MATERIAL_ID__url_true
    ],
    render: function(citation) {
        const instructor = sectionRender(SECTION_INSTRUCTOR, citation);
        const production = sectionRender(SECTION_MOVIE_PRODUCTION, citation);
        return (
            sectionRender(SECTION_PRODUCER, citation, !instructor) +
            (instructor ? " & " + instructor : "") +
            ". (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            "). <i>" +
            sectionRender(SECTION_TITLE__movie, citation) +
            "</i> [Streaming]. " +
            (production ? production + ". " : "") +
            sectionRender(SECTION_MATERIAL_ID__url_true, citation)
        );
    },
    sortKey: movieBlurayType.sortKey
};

const movieOtherFormatType = {
    id: "24",
    formatTitle: "Film",
    type: "movieOtherFormat",
    urlSlug: "film-andet-format",
    materialTitle: "Andet format",
    materialType: MATERIAL_MOVIE,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: false,
    sections: [
        SECTION_DESCRIBE_FORMAT,
        SECTION_TITLE__movie,
        SECTION_INSTRUCTOR,
        SECTION_PRODUCER,
        SECTION_VERSION__release_year,
        SECTION_MOVIE_PRODUCTION__name__false,
        SECTION_MATERIAL_ID__url_false
    ],
    render: function(citation) {
        const instructor = sectionRender(SECTION_INSTRUCTOR, citation);
        return (
            sectionRender(SECTION_PRODUCER, citation, !instructor) +
            (instructor ? " & " + instructor : "") +
            ". (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            "). <i>" +
            sectionRender(SECTION_TITLE__movie, citation) +
            "</i> [" +
            sectionRender(SECTION_DESCRIBE_FORMAT, citation) +
            "]. " +
            sectionRender(SECTION_MOVIE_PRODUCTION, citation) +
            "."
        );
    },
    sortKey: movieBlurayType.sortKey
};

const onlineRecordingsType = {
    id: "25",
    formatTitle: "Online optagelser",
    type: "onlineRecordingsType",
    urlSlug: "online-optagelser",
    materialTitle: "Online optagelser",
    materialType: MATERIAL_OTHER_RECORDINGS,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: true,
    sections: [
        SECTION_TITLE_title,
        SECTION_TYPE_OF_RECORDINGS,
        SECTION_PUBLISHER_PERSONS,
        SECTION_RELEASE_DATE__true,
        SECTION_MATERIAL_ID__url_true,
        SECTION_ADDTIONAL_ANNOTATIONS
    ],
    render: function(citation) {
        const date = sectionRender(SECTION_RELEASE_DATE__true, citation);
        const additional = sectionRender(
            SECTION_ADDTIONAL_ANNOTATIONS,
            citation
        );
        return (
            sectionRender(SECTION_PUBLISHER_PERSONS, citation) +
            " " +
            (additional ? "[" + additional + "]. " : "") +
            "(" +
            date[3] +
            "). <i>" +
            sectionRender(SECTION_TITLE_title, citation) +
            "</i> [" +
            sectionRender(SECTION_TYPE_OF_RECORDINGS, citation) +
            "]. " +
            sectionRender(SECTION_MATERIAL_ID__url_true, citation)
        );
    },
    sortKey: function(citation) {
        const date = sectionRender(SECTION_RELEASE_DATE__true, citation);
        return (
            sectionRender(SECTION_PUBLISHER_PERSONS, citation) +
            " (" +
            date[0] +
            ") " +
            sectionRender(SECTION_TITLE_title, citation)
        );
    }
};

const audiobookCdType = {
    id: "31",
    formatTitle: "Lydbog",
    type: "audiobookCd",
    urlSlug: "lydbog-cd",
    materialTitle: "CD",
    materialType: MATERIAL_SOUNDBOOK,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: false,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__all_true,
        SECTION_EDITOR,
        SECTION_PUBLISHER__name,
        SECTION_VERSION__release_year
    ],
    render: function(data) {
        const publisher = sectionRender(SECTION_PUBLISHER__all_true, data);
        return (
            joinNames(sectionRender(SECTION_AUTHOR__all_true, data)) +
            " (" +
            sectionRender(SECTION_VERSION__release_year, data) +
            "). <i>" +
            sectionRender(SECTION_TITLE, data) +
            "</i> [CD]. " +
            publisher +
            "."
        );
    },
    sortKey: function(citation) {
        return (
            sectionRender(SECTION_AUTHOR__all_true, citation) +
            " (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            ") " +
            sectionRender(SECTION_TITLE, citation)
        );
    }
};

const audiobookCassetteType = {
    id: "32",
    formatTitle: "Lydbog",
    type: "audiobookCassetteType",
    urlSlug: "lydbog-kassette",
    materialTitle: "Kassette",
    materialType: MATERIAL_SOUNDBOOK,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: false,
    sections: audiobookCdType.sections,
    render: function(data) {
        const publisher = sectionRender(SECTION_PUBLISHER__all_true, data);
        return (
            joinNames(sectionRender(SECTION_AUTHOR__all_true, data)) +
            " (" +
            sectionRender(SECTION_VERSION__release_year, data) +
            "). <i>" +
            sectionRender(SECTION_TITLE, data) +
            "</i> [Kassette]. " +
            publisher +
            "."
        );
    },
    sortKey: audiobookCdType.sortKey
};

const audiobookStreamingType = {
    id: "33",
    formatTitle: "Lydbog",
    type: "audiobookStreaming",
    urlSlug: "lydbog-streaming",
    materialTitle: "Streaming",
    materialType: MATERIAL_SOUNDBOOK,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: true,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__all_true,
        SECTION_EDITOR,
        SECTION_PUBLISHER__name__false,
        SECTION_VERSION__release_year,
        SECTION_MATERIAL_ID__url_true
    ],
    render: function(data) {
        return (
            joinNames(sectionRender(SECTION_AUTHOR__all_true, data)) +
            " (" +
            sectionRender(SECTION_VERSION__release_year, data) +
            "). <i>" +
            sectionRender(SECTION_TITLE, data) +
            "</i> [Streaming]. " +
            sectionRender(SECTION_MATERIAL_ID__url_true, data)
        );
    },
    sortKey: audiobookCdType.sortKey
};

const audiobookOtherFormatsType = {
    id: "34",
    formatTitle: "Lydbog",
    type: "audiobookOtherFormats",
    urlSlug: "lydbog-andre-formater",
    materialTitle: "Andre formater",
    materialType: MATERIAL_SOUNDBOOK,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: false,
    sections: [
        SECTION_DESCRIBE_FORMAT,
        SECTION_TITLE,
        SECTION_AUTHOR__all_true,
        SECTION_EDITOR,
        SECTION_PUBLISHER__name__false,
        SECTION_VERSION__release_year,
        SECTION_MATERIAL_ID__url_false
    ],
    render: function(data) {
        const publisher = sectionRender(SECTION_PUBLISHER__all_false, data);
        return (
            joinNames(sectionRender(SECTION_AUTHOR__all_true, data)) +
            " (" +
            sectionRender(SECTION_VERSION__release_year, data) +
            "). <i>" +
            sectionRender(SECTION_TITLE, data) +
            "</i> [" +
            sectionRender(SECTION_DESCRIBE_FORMAT, data) +
            "]. " +
            publisher +
            "."
        );
    },
    sortKey: audiobookCdType.sortKey
};

const audioPodcastType = {
    id: "35",
    formatTitle: "Podcast",
    type: "audioPodcastType",
    urlSlug: "podcast",
    materialTitle: "Podcast",
    materialType: MATERIAL_PODCAST,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: true,
    sections: [
        SECTION_NAME_OF_PODCAST,
        SECTION_HOST__false,
        SECTION_PRODUCER_host_false,
        SECTION_RELEASE_DATE,
        SECTION_ADDTIONAL_ANNOTATIONS,
        SECTION_MATERIAL_ID__url_true
    ],
    render: data => {
        const date = sectionRender(SECTION_RELEASE_DATE, data);
        const dateFormatted = date[3] ? "(" + date[3] + "). " : "";
        const host = sectionRender(SECTION_HOST__false, data, true);
        const producer = sectionRender(
            SECTION_PRODUCER_host_false,
            data,
            !host
        );

        let names = [];
        if (producer) {
            // Concat ensures that the passed arguments are arrays, so
            // it doesn't matter if producer is a string.
            names = names.concat(producer);
        }
        if (host) {
            names = names.concat(host);
        }

        return (
            joinNames(names) +
            (host || producer ? ". " + dateFormatted : "") +
            sectionRender(SECTION_NAME_OF_PODCAST, data) +
            " [Audio podcast]. " +
            (host || producer ? "" : dateFormatted) +
            sectionRender(SECTION_MATERIAL_ID__url_true, data)
        );
    },
    sortKey: data => {
        return (
            sectionRender(SECTION_HOST__false, data) +
            " (" +
            sectionRender(SECTION_RELEASE_DATE, data)[0] +
            ") " +
            sectionRender(SECTION_NAME_OF_PODCAST, data)
        );
    }
};

const musicRender = (format, dateField, data, extra) => {
    const composer = joinNames(sectionRender(SECTION_MUSIC_COMPOSER, data));
    const date = sectionRender(dateField, data);
    const title = sectionRender(SECTION_MUSIC_TITLE, data);
    const artists = joinNames(sectionRender(SECTION_MUSIC_ARTIST, data));
    const label = sectionRender(SECTION_MUSIC_RECORD, data);
    const songWriter = sectionRender(SECTION_MUSIC_SONG_WRITER, data);
    let labelDate =
        label[1] || label[2]
            ? [label[1], label[2]].filter(item => item).join(", ")
            : "";
    if (composer) {
        return (
            (songWriter ? songWriter + " (Tekstforfatter) & " : "") +
            composer +
            (songWriter ? " (Komponist). " : " ") +
            (date[0] ? "(" + date[0] + "). " : "") +
            title[0] +
            (artists ? " [Indspillet af " + artists + "]" : "") +
            ". På <i>" +
            title[1] +
            "</i> [" +
            format +
            "]." +
            (label[0]
                ? " " + ((labelDate ? labelDate + ": " : "") + label[0] + ".")
                : "") +
            (extra ? extra : "") +
            (date[1] ? " (" + date[1] + ")" : "")
        );
    } else {
        return (
            title[0] +
            (artists ? " [Indspillet af " + artists + "]. " : ". ") +
            (date[0] ? "(" + date[0] + "). " : "") +
            "På <i>" +
            title[1] +
            "</i> [" +
            format +
            "]." +
            (label[0]
                ? " " + ((labelDate ? labelDate + ": " : "") + label[0] + ".")
                : "") +
            (extra ? extra : "") +
            (date[1] ? " (" + date[1] + ")" : "")
        );
    }
};

const musicOtherFormatsType = {
    id: "41",
    formatTitle: "Musik",
    type: "musicOtherFormats",
    urlSlug: "musik-andre-formater",
    materialTitle: "Andre formater",
    materialType: MATERIAL_MUSIC,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: false,
    sections: [
        SECTION_DESCRIBE_FORMAT,
        SECTION_MUSIC_TITLE,
        SECTION_MUSIC_COMPOSER,
        SECTION_MUSIC_ARTIST,
        SECTION_MUSIC_SONG_WRITER,
        SECTION_MUSIC_YEAR,
        SECTION_MUSIC_RECORD__name__false,
        SECTION_ADDTIONAL_ANNOTATIONS,
        SECTION_MATERIAL_ID__url_false
    ],
    render: function(data) {
        const url = sectionRender(SECTION_MATERIAL_ID__url_false, data);
        return (
            musicRender(
                sectionRender(SECTION_DESCRIBE_FORMAT, data),
                SECTION_MUSIC_YEAR,
                data
            ) + (url ? " " + url : "")
        );
    },
    sortKey: function(data) {
        const title = sectionRender(SECTION_MUSIC_TITLE, data);
        const date = sectionRender(SECTION_MUSIC_YEAR, data);
        return (
            sectionRender(SECTION_MUSIC_COMPOSER, data) +
            " (" +
            date[0] +
            ") " +
            title[0]
        );
    }
};

const musicStreamingType = {
    id: "42",
    formatTitle: "Musik",
    type: "musicSreaming",
    urlSlug: "musik-streaming",
    materialTitle: "Streaming",
    materialType: MATERIAL_MUSIC,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: true,
    sections: [
        SECTION_MUSIC_TITLE,
        SECTION_MUSIC_COMPOSER,
        SECTION_MUSIC_ARTIST,
        SECTION_MUSIC_SONG_WRITER,
        SECTION_MUSIC_YEAR,
        SECTION_MUSIC_RECORD__name__false,
        SECTION_ADDTIONAL_ANNOTATIONS,
        SECTION_MATERIAL_ID__url_true
    ],
    render: function(data) {
        const url = sectionRender(SECTION_MATERIAL_ID__url_true, data);
        return musicRender(
            "Streaming",
            SECTION_MUSIC_YEAR,
            data,
            url ? " " + url : ""
        );
    },
    sortKey: musicOtherFormatsType.sortKey
};

const musicCDType = {
    id: "43",
    formatTitle: "Musik",
    type: "musicCD",
    urlSlug: "musik-cd",
    materialTitle: "CD",
    materialType: MATERIAL_MUSIC,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: false,
    sections: [
        SECTION_MUSIC_TITLE,
        SECTION_MUSIC_COMPOSER,
        SECTION_MUSIC_ARTIST,
        SECTION_MUSIC_SONG_WRITER,
        SECTION_MUSIC_YEAR__copyright_true,
        SECTION_MUSIC_RECORD__name__false,
        SECTION_ADDTIONAL_ANNOTATIONS
    ],
    render: function(data) {
        return musicRender("CD", SECTION_MUSIC_YEAR__copyright_true, data);
    },
    sortKey: function(data) {
        const title = sectionRender(SECTION_MUSIC_TITLE, data);
        const date = sectionRender(SECTION_MUSIC_YEAR__copyright_true, data);
        return (
            sectionRender(SECTION_MUSIC_COMPOSER, data) +
            " (" +
            date[0] +
            ") " +
            title[0]
        );
    }
};

const musicCassetteType = {
    id: "44",
    formatTitle: "Musik",
    type: "musicCassette",
    urlSlug: "musik-kassette",
    materialTitle: "Kassette",
    materialType: MATERIAL_MUSIC,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: false,
    sections: musicCDType.sections,
    render: function(data) {
        return musicRender(
            "Kassette",
            SECTION_MUSIC_YEAR__copyright_true,
            data
        );
    },
    sortKey: musicCDType.sortKey
};

const musicLPType = {
    id: "45",
    formatTitle: "Musik",
    type: "musicLP",
    urlSlug: "musik-lp",
    materialTitle: "LP",
    materialType: MATERIAL_MUSIC,
    navigationType: NAVIGATION_AUDIBLE,
    navigationVisible: false,
    sections: musicCDType.sections,
    render: function(data) {
        return musicRender("LP", SECTION_MUSIC_YEAR__copyright_true, data);
    },
    sortKey: musicCDType.sortKey
};

const visualArtworkPhysical = {
    id: "50",
    formatTitle: "Kunstværk",
    type: "visualArtworkPhysical",
    urlSlug: "kunstværk-fysisk-sted",
    materialTitle: "På fysisk sted",
    materialType: MATERIAL_ARTWORK,
    navigationType: NAVIGATION_VISUAL,
    navigationVisible: true,
    sections: [
        SECTION_TYPE_OF_ART,
        SECTION_ART_ARTIST,
        SECTION_TITLE_title,
        SECTION_PHYSICAL_LOCATION,
        SECTION_PRODUCTION_YEAR
    ],
    render: function(data) {
        const location = sectionRender(SECTION_PHYSICAL_LOCATION, data);
        return (
            sectionRender(SECTION_ART_ARTIST, data) +
            " (" +
            sectionRender(SECTION_PRODUCTION_YEAR, data) +
            "). <i>" +
            sectionRender(SECTION_TITLE_title, data) +
            "</i> [" +
            sectionRender(SECTION_TYPE_OF_ART, data) +
            "]. " +
            location[1] +
            (location[2] ? ", " + location[2] : "") +
            ": " +
            location[0] +
            "."
        );
    },
    sortKey: function(data) {
        return (
            sectionRender(SECTION_ART_ARTIST, data) +
            " (" +
            sectionRender(SECTION_PRODUCTION_YEAR, data) +
            ") " +
            sectionRender(SECTION_TITLE_title, data)
        );
    }
};

const visualArtworkOnline = {
    id: "51",
    formatTitle: "Kunstværk",
    type: "visualArtworkOnline",
    urlSlug: "kunstværk-online",
    materialTitle: "Online",
    materialType: MATERIAL_ARTWORK,
    navigationType: NAVIGATION_VISUAL,
    navigationVisible: false,
    sections: [
        SECTION_TYPE_OF_ART,
        SECTION_ART_ARTIST,
        SECTION_TITLE_title,
        SECTION_PRODUCTION_YEAR,
        SECTION_MATERIAL_ID__url_true
    ],
    render: function(data) {
        return (
            sectionRender(SECTION_ART_ARTIST, data) +
            " (" +
            sectionRender(SECTION_PRODUCTION_YEAR, data) +
            "). <i>" +
            sectionRender(SECTION_TITLE_title, data) +
            "</i> [" +
            sectionRender(SECTION_TYPE_OF_ART, data) +
            "]. " +
            sectionRender(SECTION_MATERIAL_ID__url_true, data)
        );
    },
    sortKey: visualArtworkPhysical.sortKey
};

const visualCartoonSerieType = {
    id: "52",
    formatTitle: "Tegneserie",
    type: "visualCartoonSerie",
    urlSlug: "tegneserie",
    materialTitle: "Tegneserie",
    materialType: MATERIAL_CARTOON_SERIE,
    navigationType: NAVIGATION_VISUAL,
    navigationVisible: true,
    sections: [
        SECTION_TITLE,
        SECTION_AUTHOR__unknown_anonymous,
        SECTION_VERSION__edition_release,
        SECTION_PUBLISHER__name,
        SECTION_MATERIAL_ID__url_false
    ],
    render: function(data) {
        const edition = sectionRender(SECTION_VERSION__edition_release, data);
        const publisher = sectionRender(SECTION_PUBLISHER, data);
        return (
            joinNames(sectionRender(SECTION_AUTHOR__unknown_anonymous, data)) +
            " (" +
            edition[0] +
            "). <i>" +
            sectionRender(SECTION_TITLE, data) +
            "</i> (" +
            edition[1] +
            "). " +
            publisher +
            "." +
            edition[2]
        );
    },
    sortKey: function(citation) {
        const edition = sectionRender(
            SECTION_VERSION__edition_release,
            citation
        );
        return (
            sectionRender(SECTION_AUTHOR__unknown_anonymous, citation) +
            " (" +
            edition[0] +
            ") " +
            sectionRender(SECTION_TITLE, citation)
        );
    }
};

const visualChildrenBookType = {
    id: "53",
    formatTitle: "Børnebilledbog",
    type: "visualChildrenBook",
    urlSlug: "børnebilledbog",
    materialTitle: "Børnebilledbog",
    materialType: MATERIAL_CHILDREN_BOOK,
    navigationType: NAVIGATION_VISUAL,
    navigationVisible: true,
    sections: visualCartoonSerieType.sections,
    render: visualCartoonSerieType.render,
    sortKey: visualCartoonSerieType.sortKey
};

const programTvFictionType = {
    id: "60",
    formatTitle: "Program (TV / Online)",
    type: "programTvFictionType",
    urlSlug: "program-tv-fiction",
    materialTitle: "Tv-fiktion",
    materialType: MATERIAL_TV_PROGRAM,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: true,
    sections: [
        SECTION_TITLE_title,
        SECTION_INSTRUCTOR,
        SECTION_PRODUCER__false,
        SECTION_PROGRAM_SCRIPT_WRITER,
        SECTION_VERSION__release_year,
        SECTION_PROGRAM_PRODUCTION,
        SECTION_ADDTIONAL_ANNOTATIONS__true
    ],
    render: citation => {
        const script = sectionRender(SECTION_PROGRAM_SCRIPT_WRITER, citation);
        const producer = sectionRender(SECTION_PRODUCER__false, citation);
        return (
            (script ? script + " & " : "") +
            sectionRender(SECTION_INSTRUCTOR, citation) +
            ". (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            "). " +
            (producer ? "I: " + producer + ", " : "") +
            "<i>" +
            sectionRender(SECTION_TITLE_title, citation) +
            "</i> [" +
            sectionRender(SECTION_ADDTIONAL_ANNOTATIONS__true, citation) +
            "]. " +
            sectionRender(SECTION_PROGRAM_PRODUCTION, citation) +
            "."
        );
    },
    sortKey: citation => {
        return (
            sectionRender(SECTION_INSTRUCTOR, citation, true) +
            " (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            ") " +
            sectionRender(SECTION_TITLE_title, citation)
        );
    }
};

const programTvFictionSerierType = {
    id: "61",
    formatTitle: "Program (TV / Online)",
    type: "programTvFictionSerierType",
    urlSlug: "program-tv-fiction-serier",
    materialTitle: "Tv-fiktion / serier",
    materialType: MATERIAL_TV_PROGRAM,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: false,
    sections: [
        SECTION_TITLE_serie,
        SECTION_INSTRUCTOR,
        SECTION_PRODUCER__false,
        SECTION_PROGRAM_SCRIPT_WRITER,
        SECTION_VERSION__release_year,
        SECTION_SERIE,
        SECTION_PROGRAM_PRODUCTION,
        SECTION_ADDTIONAL_ANNOTATIONS__true
    ],
    render: citation => {
        const script = sectionRender(SECTION_PROGRAM_SCRIPT_WRITER, citation);
        const producer = sectionRender(SECTION_PRODUCER__false, citation);
        const title = sectionRender(SECTION_TITLE_serie, citation);
        const episode = sectionRender(SECTION_SERIE, citation);
        return (
            (script ? script + " & " : "") +
            sectionRender(SECTION_INSTRUCTOR, citation) +
            ". (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            "). " +
            (title[1] ? title[1] + ", s" : "S") +
            "æson " +
            episode[0] +
            ", episode " +
            episode[1] +
            " [" +
            sectionRender(SECTION_ADDTIONAL_ANNOTATIONS__true, citation) +
            "]. " +
            (producer ? "I: " + producer + ", " : "") +
            "<i>" +
            title[0] +
            "</i>. " +
            sectionRender(SECTION_PROGRAM_PRODUCTION, citation) +
            "."
        );
    },
    sortKey: citation => {
        const title = sectionRender(SECTION_TITLE_serie, citation);
        return (
            sectionRender(SECTION_INSTRUCTOR, citation, true) +
            " (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            ") " +
            title[0]
        );
    }
};

const programTvFactsType = {
    id: "62",
    formatTitle: "Program (TV / Online)",
    type: "programTvFactsType",
    urlSlug: "program-tv-fakta",
    materialTitle: "Tv-fakta",
    materialType: MATERIAL_TV_PROGRAM,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: false,
    sections: [
        SECTION_TITLE_title,
        SECTION_ORGANIZER,
        SECTION_EDITOR,
        SECTION_RELEASE_DATE__true,
        SECTION_PROGRAM_PRODUCTION,
        SECTION_ADDTIONAL_ANNOTATIONS__true
    ],
    render: citation => {
        const editor = joinNames(sectionRender(SECTION_EDITOR, citation, true));
        const date = sectionRender(SECTION_RELEASE_DATE__true, citation);
        return (
            sectionRender(SECTION_ORGANIZER, citation) +
            " (Tilrettelægger)" +
            (editor ? " & " + editor + " (Redaktør)" : "") +
            ". (" +
            date[3] +
            "). " +
            "<i>" +
            sectionRender(SECTION_TITLE_title, citation) +
            "</i> [" +
            sectionRender(SECTION_ADDTIONAL_ANNOTATIONS__true, citation) +
            "]. " +
            sectionRender(SECTION_PROGRAM_PRODUCTION, citation) +
            "."
        );
    },
    sortKey: citation => {
        const date = sectionRender(SECTION_RELEASE_DATE__true, citation);
        return (
            sectionRender(SECTION_ORGANIZER, citation, true) +
            " (" +
            date[0] +
            ") " +
            sectionRender(SECTION_TITLE_title, citation)
        );
    }
};

const programTvOnlineFactType = {
    id: "63",
    formatTitle: "Program (TV / Online)",
    type: "programTvOnlineFactType",
    urlSlug: "program-tv-online-fakta",
    materialTitle: "Online-fakta",
    materialType: MATERIAL_TV_PROGRAM,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: false,
    sections: programTvFactsType.sections
        .filter(i => i.keyName !== "SECTION_PROGRAM_PRODUCTION")
        .concat([SECTION_MATERIAL_ID__url_true]),
    render: citation => {
        const editor = joinNames(sectionRender(SECTION_EDITOR, citation, true));
        const date = sectionRender(SECTION_RELEASE_DATE__true, citation);
        return (
            sectionRender(SECTION_ORGANIZER, citation) +
            " (Tilrettelægger)" +
            (editor ? " & " + editor + " (Redaktør)" : "") +
            ". (" +
            date[3] +
            "). " +
            "<i>" +
            sectionRender(SECTION_TITLE_title, citation) +
            "</i> [" +
            sectionRender(SECTION_ADDTIONAL_ANNOTATIONS__true, citation) +
            "]. " +
            sectionRender(SECTION_MATERIAL_ID__url_true, citation)
        );
    },
    sortKey: programTvFactsType.sortKey
};

const programTvOnlineFiktionType = {
    id: "63",
    formatTitle: "Program (TV / Online)",
    type: "programTvOnlineFiktionType",
    urlSlug: "program-tv-online-fiktion",
    materialTitle: "Online-fiktion",
    materialType: MATERIAL_TV_PROGRAM,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: false,
    sections: programTvFictionType.sections
        .filter(i => i.keyName !== "SECTION_PROGRAM_PRODUCTION")
        .concat([SECTION_MATERIAL_ID__url_true]),
    render: citation => {
        const script = sectionRender(SECTION_PROGRAM_SCRIPT_WRITER, citation);
        const producer = sectionRender(SECTION_PRODUCER__false, citation);
        return (
            (script ? script + " & " : "") +
            sectionRender(SECTION_INSTRUCTOR, citation) +
            ". (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            "). " +
            (producer ? "I: " + producer + ", " : "") +
            "<i>" +
            sectionRender(SECTION_TITLE_title, citation) +
            "</i> [" +
            sectionRender(SECTION_ADDTIONAL_ANNOTATIONS__true, citation) +
            "]. " +
            sectionRender(SECTION_MATERIAL_ID__url_true, citation)
        );
    },
    sortKey: programTvFictionType.sortKey
};

const programTvOnlineFictionSerierType = {
    id: "64",
    formatTitle: "Program (TV / Online)",
    type: "programTvOnlineFictionSerierType",
    urlSlug: "program-tv-online-fiction-serier",
    materialTitle: "Online-fiktion / serier",
    materialType: MATERIAL_TV_PROGRAM,
    navigationType: NAVIGATION_IMAGERY,
    navigationVisible: false,
    sections: programTvFictionSerierType.sections
        .filter(i => i.keyName !== "SECTION_PROGRAM_PRODUCTION")
        .concat([SECTION_MATERIAL_ID__url_true]),
    render: citation => {
        const script = sectionRender(SECTION_PROGRAM_SCRIPT_WRITER, citation);
        const producer = sectionRender(SECTION_PRODUCER__false, citation);
        const title = sectionRender(SECTION_TITLE_serie, citation);
        const episode = sectionRender(SECTION_SERIE, citation);
        return (
            (script ? script + " & " : "") +
            sectionRender(SECTION_INSTRUCTOR, citation) +
            ". (" +
            sectionRender(SECTION_VERSION__release_year, citation) +
            "). " +
            (title[1] ? title[1] + ", s" : "S") +
            "æson " +
            episode[0] +
            ", episode " +
            episode[1] +
            " [" +
            sectionRender(SECTION_ADDTIONAL_ANNOTATIONS__true, citation) +
            "]. " +
            (producer ? "I: " + producer + " " : "") +
            "<i>" +
            title[0] +
            "</i>. " +
            sectionRender(SECTION_MATERIAL_ID__url_true, citation)
        );
    },
    sortKey: programTvFictionSerierType.sortKey
};

const citationTypes = [
    bookType,
    eBookType,
    bookPartType,
    eBookPartType,
    thesisType,
    journalType,
    journalOnlineType,
    newspaperType,
    nodeType,
    nodeOnlineType,
    websiteBlogPostType,
    websiteBlogCommentType,
    websiteInformationType,
    websitePressReleaseType,
    websiteWikipediaArticleType,
    websiteOtherformatType,
    websiteReviewType,
    websiteInterviewType,
    movieBlurayType,
    movieDvdType,
    movieStreamingType,
    movieOtherFormatType,
    onlineRecordingsType,
    audiobookCdType,
    audiobookCassetteType,
    audiobookStreamingType,
    audiobookOtherFormatsType,
    audioPodcastType,
    musicOtherFormatsType,
    musicStreamingType,
    musicCDType,
    musicCassetteType,
    musicLPType,
    visualCartoonSerieType,
    visualChildrenBookType,
    visualArtworkPhysical,
    visualArtworkOnline,
    programTvFictionType,
    programTvFictionSerierType,
    programTvFactsType,
    programTvOnlineFactType,
    programTvOnlineFiktionType,
    programTvOnlineFictionSerierType
];

export default citationTypes;
