import { NAVIGATION_MENU_TYPES, MATERIAL_TYPES } from './navigationTypes'
import { SECTIONS_TYPES } from './sectionsTypes'

const {
    SECTION_AUTHOR__book,
    SECTION_AUTHOR__eBook,
    SECTION_AUTHOR__thesis,
    SECTION_AUTHOR__bookPart_fullBook,
    SECTION_AUTHOR__eBookPart_fullBook,
    SECTION_AUTHOR__bookPart_part,
    SECTION_AUTHOR__eBookPart_part,
    SECTION_AUTHOR__website,
    SECTION_VERSION__book,
    SECTION_VERSION,
    SECTION_VERSION__thesis,
    SECTION_EDITOR,
    SECTION_TITLE,
    SECTION_PART_TITLE__bookPart,
    SECTION_PUBLISHER,
    SECTION_PUBLISHER__eBook,
    SECTION_PUBLISHER__thesis,
    SECTION_MATERIAL_ID,
    SECTION_MATERIAL_ID__thesis,
    SECTION_PAGE_NR,
    SECTION_EDUCATION_AND_INSTITUTION
} = SECTIONS_TYPES

const {
    NAVIGATION_IMAGERY,
    NAVIGATION_AUDIBLE,
    NAVIGATION_TEXT,
    NAVIGATION_VISUAL
} = NAVIGATION_MENU_TYPES

const {
    MATERIAL_BOOK,
    MATERIAL_PART_BOOK,
    MATERIAL_THESIS,
} = MATERIAL_TYPES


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
    elements            => which elements it consist of
}
*/

const sectionRender = (section, citation) => {
    return section.render(citation[section.keyName] || {})
}

const bookType = {
    id: '1',
    formatTitle: 'Bog',
    type: 'book',
    urlSlug: 'bog',
    materialTitle: 'Trykt bog',
    materialType: MATERIAL_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_AUTHOR__book,
        SECTION_EDITOR,
        SECTION_TITLE,
        SECTION_VERSION__book,
        SECTION_PUBLISHER
    ],
    render: function(citation) {
        const edition = sectionRender(SECTION_VERSION__book, citation)
        const editionRender = edition[1] == 1 ? '' : ' (' + edition[1] + '. udgave)'
        const publisher = sectionRender(SECTION_PUBLISHER, citation)
        return sectionRender(SECTION_AUTHOR__book, citation) + '. ('
            + edition[0] + '). '
            + sectionRender(SECTION_TITLE, citation) + editionRender + '. ' +
            publisher[1] + ', ' + publisher[2] +': ' + publisher[0] + '.';
    }
}

const eBookType = {
    id: '2',
    formatTitle: 'Bog',
    type: 'eBook',
    urlSlug: 'ebog-eller-online',
    materialTitle: 'E-bog / online',
    materialType: MATERIAL_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: [
        SECTION_AUTHOR__eBook,
        SECTION_EDITOR,
        SECTION_TITLE,
        SECTION_VERSION,
        SECTION_PUBLISHER__eBook,
        SECTION_MATERIAL_ID
    ],
    render: function(citation) {
        return JSON.stringify(citation)
    }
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
        SECTION_VERSION,
        SECTION_AUTHOR__bookPart_part,
        SECTION_AUTHOR__bookPart_fullBook,
        SECTION_EDITOR,
        SECTION_TITLE,
        SECTION_VERSION,
        SECTION_PUBLISHER
    ],
    render: function(citation) {
        return JSON.stringify(citation)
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
        SECTION_VERSION,
        SECTION_AUTHOR__bookPart_part,
        SECTION_AUTHOR__bookPart_fullBook,
        SECTION_EDITOR,
        SECTION_TITLE,
        SECTION_VERSION,
        SECTION_MATERIAL_ID
    ],
    render: function(citation) {
        return JSON.stringify(citation)
    }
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
        SECTION_TITLE,
        SECTION_AUTHOR__thesis,
        SECTION_VERSION__thesis,
        SECTION_EDUCATION_AND_INSTITUTION,
        SECTION_MATERIAL_ID__thesis
    ],
    render: function(citation) {
        return JSON.stringify(citation)
    }
}

const citationTypes = [
    bookType,
    eBookType,
    bookPartType,
    eBookPartType,
    thesisType
    // eBookPartType,
    // thesisType
]

export default citationTypes
