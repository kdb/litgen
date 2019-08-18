import { NAVIGATION_MENU_TYPES, MATERIAL_TYPES } from './navigationTypes'
import { INPUT_FIELD_TYPES } from './inputFieldTypes'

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


const {
    FIELD_PUBLICATION_DATE,
    FIELD_PUBLICATION_YEAR,
    FIELD_PUBLICATION_EDITION,
    FIELD_PUBLICATION_SERIE,
    FIELD_PUBLISHER_NAME,
    FIELD_PUBLISHER_COUNTRY,
    FIELD_PUBLISHER_CITY,
    FIELD_PAGENR_FROM,
    FIELD_PAGENR_TO,
    FIELD_SOURCE_TITLE,
    FIELD_UNDER_TITLE,
    FIELD_PART_TITLE,
    FIELD_DOI,
    FIELD_URL_OR_DB,
    FIELD_EDUCATION_AND_INSTITUTION,
    FIELD_ADDTIONAL_ANNOTATIONS,
    FIELD_AUTHOR_FIRST_NAME,
    FIELD_AUTHOR_LAST_NAME,
    FIELD_AUTHOR_ALIAS,
    FIELD_AUTHOR_UNKNOWN,
    FIELD_AUTHOR_UNKNOWN_PART,
    FIELD_AUTHOR_ANONYMOUS,
    FIELD_AUTHOR_ANONYMOUS_PART,
    FIELD_AUTHOR_EDITOR,
    FIELD_EDITOR_FIRST_NAME,
    FIELD_EDITOR_LAST_NAME
} = INPUT_FIELD_TYPES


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
    fields: {
        required: [
            FIELD_AUTHOR_FIRST_NAME,
            FIELD_AUTHOR_LAST_NAME,
            FIELD_AUTHOR_UNKNOWN,
            FIELD_AUTHOR_ANONYMOUS,
            FIELD_AUTHOR_EDITOR,
            FIELD_PUBLISHER_NAME,
            FIELD_PUBLISHER_COUNTRY,
            FIELD_PUBLISHER_CITY,
            FIELD_SOURCE_TITLE,
            FIELD_PUBLICATION_EDITION,
            FIELD_PUBLICATION_YEAR
        ],
        notRequired: [
            FIELD_PUBLICATION_SERIE,
            FIELD_EDITOR_FIRST_NAME,
            FIELD_EDITOR_LAST_NAME,
            FIELD_UNDER_TITLE
        ]
    }
}

// const eBookType = {
//     id: '2',
//     title: 'eBog / online',
//     type: 'eBook',
//     urlSlug: 'ebog-eller-online',
//     materialType: MATERIAL_BOOK,
//     navigationType: NAVIGATION_TEXT,
//     navigationVisible: false,
//     fields: {

//     }
// }

// const bookPartType = {
//     id: '3',
//     title: 'Del af bog',
//     type: 'bookPart',
//     urlSlug: 'del-af-bog',
//     materialType: MATERIAL_PART_BOOK,
//     navigationType: NAVIGATION_TEXT,
//     navigationVisible: true,
//     elements: [ELEMENT_TITLE]
// }

// const eBookPartType = {
//     id: '4',
//     title: 'Del af eBog / online',
//     type: 'eBookPart',
//     urlSlug: 'del-af-ebog-eller-online',
//     materialType: MATERIAL_PART_BOOK,
//     navigationType: NAVIGATION_TEXT,
//     navigationVisible: false,
//     elements: [ELEMENT_TITLE]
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
    // eBookType,
    // bookPartType,
    // eBookPartType,
    // thesisType
]

export default citationTypes
