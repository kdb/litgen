import React, { useState } from 'react'
import { Link, withRouter } from 'react-router-dom'

import { IconFoldout, IconClose } from '../components/Icons'
import { ButtonIcon } from '../components/Button'

import citationTypes from '../types/citationTypes'
import { NAVIGATION_MENU_TYPES } from '../types/navigationTypes'

const {
    NAVIGATION_IMAGERY,
    NAVIGATION_AUDIBLE,
    NAVIGATION_TEXT,
    NAVIGATION_VISUAL
} = NAVIGATION_MENU_TYPES

const menuSections = {
    [NAVIGATION_IMAGERY]: {
        id: NAVIGATION_IMAGERY,
        title: 'levende billeder',
        description: 'Eks.: Youtube, Online streaming, DVD, Anden video mm.',
        bibliographies: []
    },
    [NAVIGATION_AUDIBLE]: {
        id: NAVIGATION_AUDIBLE,
        title: 'lyd',
        description: 'Eks.: Youtube (kun led), Online Streaming, CP, LP, Anden lydoptagelse mm.',
        bibliographies: []
    },
    [NAVIGATION_TEXT]: {
        id: NAVIGATION_TEXT,
        title: 'tekst og node',
        description: 'Eks.: Trykt bog, e-bog, i-bog, Pdf, Tekst fra website, Blog mm.',
        bibliographies: []
    },
    [NAVIGATION_VISUAL]: {
        id: NAVIGATION_VISUAL,
        title: 'visuelt',
        description: 'Eks.: Foto, Online billede, Illustrationer, Malerier, Tegneserie osv.',
        bibliographies: []
    }
}

// Pushing each bibliography type onto a menuSection
citationTypes.map((bibType) => {
    if (bibType.navigationVisible === false) { return }
    menuSections[bibType.navigationType].bibliographies.push(bibType)
})

const NavigationSection = ({ section, toggleMenu, show, currentRoute, handleNavigation }) => {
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
                {section.bibliographies.map(({formatTitle, urlSlug}) => {
                    const route = `/opret/${urlSlug}`
                    return (
                        <li key={urlSlug} className={`${currentRoute === route ? 'list-active' : ''}`}>
                            <Link to={route}> {formatTitle} </Link>
                            {
                                currentRoute === route && <ButtonIcon 
                                    onClick={handleNavigation} > 
                                    <IconClose bgColor="black" strokeColor="white"/> 
                                </ButtonIcon>
                            }
                        </li>
                    )
                })}
            </ul>
        </li>
    )
}

const Navigation = ({ history, location }) => {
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

    const handleNavigation = () => history.push('/')

    const showCloseAllButton = Object.values(state).some(i => i)
    const currentRoute = location.pathname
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
                {Object.values(menuSections).map(section => (
                    <NavigationSection
                        key={section.id}
                        section={section}
                        toggleMenu={() => toggleNavMenu(section.id)}
                        show={state[section.id]}
                        currentRoute={currentRoute}
                        handleNavigation={handleNavigation}
                    />
                ))}
            </ul>
        </nav>
    )
}

export default withRouter(Navigation)
