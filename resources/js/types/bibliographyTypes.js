import React from 'react'
import { TitleElement, PublisherElement, VersionElement } from './elementTypes'

const bookType = {
    id: '1',
    title: 'Bog',
    materialeType: 'tryktbog',
    elements: [TitleElement, VersionElement, PublisherElement]
}

const articleType = {
    id: '2',
    title: 'Artikel',
    materialeType: 'tryktbog',
    elements: [PublisherElement, VersionElement]
}

const blogType = {
    id: '3',
    title: 'Blog',
    materialeType: 'article',
    elements: [VersionElement, VersionElement, VersionElement, TitleElement]
}

const bibliographyTypes = {
    bog: bookType,
    article: articleType,
    blog: blogType
}

export default bibliographyTypes
