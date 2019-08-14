import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import { IconFoldout } from '../components/Icons'
import { ButtonIcon } from '../components/Button'

const typeImagery = {
    id: 'typeImagery',
    title: 'levende billeder',
    description: 'Eks.: Youtube, Online streaming, DVD, Anden video mm.',
    types: [
        'Youtube',
        'Film',
        'TV-udsendelse',
        'Online streaming',
        'DVD',
        'Mobiloptagelse'
    ]
}

const typeAudible = {
    id: 'typeAudible',
    title: 'lyd',
    description:
        'Eks.: Youtube (kun led), Online Streaming, CP, LP, Anden lydoptagelse mm.',
    types: [
        'Youtube (kun lyd)',
        'Musik(CD, LP, Kasettebånd mm. ',
        'Online streaming (Spotify, iTunes mm)',
        'Podcast',
        'Lydbog',
        'Radio'
    ]
}

const typeText = {
    id: 'typeText',
    title: 'tekst',
    description:
        'Eks.: Trykt bog, e-bog, i-bog, Pdf, Tekst fra website, Blog mm.',
    types: [
        'Bog',
        'Artikel',
        'Afsnit i bog',
        'Website/Internetkilde',
        'Blog',
        'Tidsskrift',
        'Opgave',
        'Online document (pdf, word)'
    ]
}

const typeVisual = {
    id: 'typeVisual',
    title: 'visuelt',
    description:
        'Eks.: Foto, Online billede, Illustrationer, Malerier, Tegneserie osv.',
    types: [
        'Foto',
        'Online billede',
        'Illustration',
        'Maleri',
        'Kunstværk',
        'Tegneserie',
        'Eget optaget foto'
    ]
}

const NavigationSection = ({ section, toggleMenu, show }) => {
    return (
        <li className='menu-list-item'>
            <div className='menu-item-header' onClick={toggleMenu}>
                <h3>{section.title}</h3>
                <IconFoldout show={show} />
            </div>
            <p>{section.description}</p>
            <ul
                className='navigation-list'
                style={{ display: show ? 'flex' : 'none' }}
            >
                {section.types.map(type => (
                    <li key={type}>
                        <Link to={`/opret/${type}`}> {type} </Link>
                    </li>
                ))}
            </ul>
        </li>
    )
}

const Navigation = () => {
    const navigationSections = [typeImagery, typeAudible, typeText, typeVisual]
    const initialState = {
        typeImagery: false,
        typeAudible: false,
        typeText: false,
        typeVisual: false
    }

    const [state, setState] = useState(initialState)

    const toggleNavMenu = key => {
        setState({
            ...state,
            [key]: !state[key]
        })
    }

    const showCloseAllButton = Object.values(state).some(i => i)

    return (
        <nav className='navigation'>
            <div className='menu-header'>
                <h3>Vælg din kilde her</h3>
                <ButtonIcon
                    className='btn-color-main'
                    onClick={() => setState(initialState)}
                    style={{ opacity: showCloseAllButton ? 1 : 0 }}
                >
                    Luk alle
                </ButtonIcon>
            </div>
            <ul className='menu-list'>
                {navigationSections.map(section => (
                    <NavigationSection
                        key={section.title}
                        section={section}
                        toggleMenu={() => toggleNavMenu(section.id)}
                        show={state[section.id]}
                    />
                ))}
            </ul>
        </nav>
    )
}

export default Navigation
