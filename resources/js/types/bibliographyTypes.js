import { ELEMENT_TYPES } from './elementTypes'

const { 
    ELEMENT_AUTHOR, 
    ELEMENT_TITLE, 
    ELEMENT_VERSION, 
    ELEMENT_PUBLISHER 
} =  ELEMENT_TYPES

const bookType = {
    id: '1',
    title: 'Bog',
    type: 'book',
    materialeType: 'tryktbog',
    elements: [ELEMENT_AUTHOR ,ELEMENT_TITLE, ELEMENT_VERSION, ELEMENT_PUBLISHER]
}

const articleType = {
    id: '2',
    title: 'Artikel',
    type: 'article',
    materialeType: 'tryktbog',
    elements: [ELEMENT_PUBLISHER, ELEMENT_VERSION]
}

const blogType = {
    id: '3',
    title: 'Blog',
    type: 'blog',
    materialeType: 'article',
    elements: [ELEMENT_AUTHOR, ELEMENT_TITLE]
}

const bibliographyTypes = {
    bog: bookType,
    artikel: articleType,
    blog: blogType
}

export default bibliographyTypes
