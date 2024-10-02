import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from "react-router-dom";

import { IconFoldout, IconClose } from '../components/Icons'
import { ButtonIcon } from '../components/Button'

import citationTypes from '../types/citationTypes'
import { NAVIGATION_MENU_TYPES } from '../types/navigationTypes'

function sortByTitle(a, b) {
    if (a.formatTitle < b.formatTitle) {
        return -1;
    }
    if (a.formatTitle > b.formatTitle) {
        return 1;
    }
    return 0;
}

const {
    NAVIGATION_IMAGERY,
    NAVIGATION_AUDIBLE,
    NAVIGATION_TEXT,
    NAVIGATION_VISUAL,
    NAVIGATION_AI,
} = NAVIGATION_MENU_TYPES

let menuSections = {
    [NAVIGATION_IMAGERY]: {
        id: NAVIGATION_IMAGERY,
        title: 'levende billeder',
        description: 'film, serier, YouTube, nyheder og andre programmer.',
        bibliographies: []
    },
    [NAVIGATION_AUDIBLE]: {
        id: NAVIGATION_AUDIBLE,
        title: 'lyd',
        description: 'musik, lydbog og podcast.',
        bibliographies: []
    },
    [NAVIGATION_TEXT]: {
        id: NAVIGATION_TEXT,
        title: 'tekst og node',
        description: 'bog, node, blogpost og andre typer webtekst.',
        bibliographies: []
    },
    [NAVIGATION_VISUAL]: {
        id: NAVIGATION_VISUAL,
        title: 'visuelt',
        description: 'kunstværk (foto, maleri og skulptur), tegneserier og børnebilledbog.',
        bibliographies: []
    },
    [NAVIGATION_AI]: {
        id: NAVIGATION_AI,
        title: 'AI',
        description: 'AI genereret billeder, ...',
        bibliographies: []
    }
}

// Pushing each bibliography type onto a menuSection
citationTypes.map((bibType) => {
    if (bibType.navigationVisible === false) { return }
    menuSections[bibType.navigationType].bibliographies.push(bibType)
})

// Sorting each bibliography by formatTitle
Object.keys(menuSections).forEach(menuKey => {
    menuSections[menuKey].bibliographies = menuSections[menuKey].bibliographies.sort(sortByTitle)
})

const NavigationSection = (props) => {
    const { section, toggleMenu, show, currentRoute, navigate } = props

    const handleClose = (e) => {
        e.preventDefault()
        navigate("/")
    }

    const handleNavigation = (e, route) => {
        e.preventDefault()
        navigate(route)
    }

    const decodedCurrentRoute = decodeURIComponent(currentRoute)
    return (
        <li className='menu-list-item'>
            <ButtonIcon className='menu-item-header' onClick={toggleMenu} aria-expanded={show}>
                <h3>{section.title}</h3>
                <IconFoldout show={show} />
            </ButtonIcon>
            <p>{section.description}</p>
            <ul
                className='navigation-list'
                style={{ display: show ? 'flex' : 'none' }}
            >
                {section.bibliographies.map(({ formatTitle, urlSlug }) => {
                    const route = `/opret/${urlSlug}`
                    return (
                        <li key={urlSlug} className={`${decodedCurrentRoute === route ? 'list-active' : ''}`}>
                            <button onClick={(e) => { handleNavigation(e, route) }}>{formatTitle}</button>
                            {
                                decodedCurrentRoute === route && <ButtonIcon
                                    aria-label="Luk kilde side"
                                    onClick={handleClose} >
                                    <IconClose bgColor="black" strokeColor="white" />
                                </ButtonIcon>
                            }
                        </li>
                    )
                })}
            </ul>
        </li>
    )
}

const Navigation = () => {
    const { pathname } = useLocation()
    const navigate = useNavigate();

    const initialState = {
        menuImagery: false,
        menuAudible: false,
        menuText: false,
        menuVisual: false
    }

    const [state, setState] = useState(initialState)

    const toggleNavMenu = key => {
        setState({
            ...state,
            [key]: !state[key]
        })
    }

    const showCloseAllButton = Object.values(state).some(i => i)
    const currentRoute = pathname
    return (
        <nav className='navigation' aria-label="Kildemenu">
            <div className='menu-header'>
                <h3>Vælg kilde</h3>
                <ButtonIcon
                    className='btn-color-main'
                    onClick={() => setState(initialState)}
                    style={{ opacity: showCloseAllButton ? 1 : 0, display: showCloseAllButton ? "inline-block" : "none" }}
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
                        navigate={navigate}
                    />
                ))}
            </ul>
        </nav>
    )
}

export default Navigation
