import { ELEMENT_TYPES } from './elementTypes'
import { NAVIGATION_MENU_TYPES, MATERIAL_TYPES } from '../types/navigationTypes'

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
    ELEMENT_AUTHOR, 
    ELEMENT_TITLE, 
    ELEMENT_VERSION, 
    ELEMENT_PUBLISHER 
} =  ELEMENT_TYPES

/*
const bibType = {
    id                  => id for bibliography type
    title               => danish title getting show multiple places
    type                => type of bibliography
    urlSlug             => slug getting showed in the url
    materialeType       => which bibliograpies should be grouped on the /create page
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
    materialeType: MATERIAL_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    elements: [ELEMENT_AUTHOR ,ELEMENT_TITLE, ELEMENT_VERSION, ELEMENT_PUBLISHER]
}

const eBookType = {
    id: '2',
    title: 'eBog / online',
    type: 'eBook',
    urlSlug: 'ebog-eller-online',
    materialeType: MATERIAL_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    elements: [ELEMENT_AUTHOR]
}

const bookPartType = {
    id: '3',
    title: 'Del af bog',
    type: 'bookPart',
    urlSlug: 'del-af-bog',
    materialeType: MATERIAL_PART_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    elements: [ELEMENT_TITLE]
}

const eBookPartType = {
    id: '4',
    title: 'Del af eBog / online',
    type: 'eBookPart',
    urlSlug: 'del-af-ebog-eller-online',
    materialeType: MATERIAL_PART_BOOK,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: false,
    elements: [ELEMENT_TITLE]
}

const thesisType = {
    id: '5',
    title: 'Afhandling',
    type: 'thesis',
    urlSlug: 'afhandling',
    materialeType: MATERIAL_THESIS,
    navigationType: NAVIGATION_TEXT,
    navigationVisible: true,
    elements: [ELEMENT_TITLE]
}

const bibliographyTypes = [
    bookType,
    eBookType,
    bookPartType,
    eBookPartType,
    thesisType
]

export default bibliographyTypes
