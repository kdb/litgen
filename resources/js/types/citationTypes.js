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
    SECTION_PAGE_NR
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
    title               => danish title getting show multiple places
    type                => type of bibliography
    urlSlug             => slug getting showed in the url
    materialType        => which bibliograpies should be grouped on the /create page
    navigationType      => which menu section in the navigation the bibliography reside
    navigationVisible   => whether the bibliography should be visbile
    elements            => which elements it consist of
}
*/

const bookType = {
    id: '1',
    title: 'Bog',
    type: 'book',
    urlSlug: 'bog',
    materialType: MATERIAL_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    sections: [
        SECTION_AUTHOR__book,
        SECTION_EDITOR,
        SECTION_TITLE,
        SECTION_VERSION__book,
        SECTION_PUBLISHER
    ]
}

const eBookType = {
    id: '2',
    title: 'E-bog',
    type: 'eBook',
    urlSlug: 'ebog',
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
    ]
}

const onlineBookType = {
    id: '3',
    title: 'Online bog',
    type: 'onlineBook',
    urlSlug: 'online-bog',
    materialType: MATERIAL_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: eBookType.sections
}


const bookPartType = {
    id: '4',
    title: 'Del af bog',
    type: 'bookPart',
    urlSlug: 'del-af-bog',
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
    ]
}

const eBookPartType = {
    id: '5',
    title: 'Del af E-bog',
    type: 'eBookPart',
    urlSlug: 'del-af-ebog',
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
        SECTION_VERSION
    ]
}

const onlineBookPartType = {
    id: '6',
    title: 'Del af E-bog online',
    type: 'onlineBookPart',
    urlSlug: 'del-af-ebog-online',
    materialType: MATERIAL_PART_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    sections: eBookPartType.sections
}
// const eBookPartType = {
//     id: '4',
//     title: 'Del af eBog / online',
//     type: 'eBookPart',
//     urlSlug: 'del-af-ebog-eller-online',
//     materialType: MATERIAL_PART_BOOK,
//     navigationType: NAVIGATION_TEXT,
//     navigationVisible: false,
//     elements: [ELEMENT_TITLE, SECTION_AUTHOR]
// }

// const thesisType = {
//     id: '5',
//     title: 'Afhandling',
//     type: 'thesis',
//     urlSlug: 'afhandling',
//     materialType: MATERIAL_THESIS,
//     navigationType: NAVIGATION_TEXT,
//     navigationVisible: true,
//     elements: [ELEMENT_TITLE]
// }

const citationTypes = [
    bookType,
    eBookType,
    onlineBookType,
    bookPartType,
    eBookPartType,
    onlineBookPartType
    // eBookPartType,
    // thesisType
]

export default citationTypes
