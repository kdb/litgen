import React from 'react'
import { Link } from 'react-router-dom'

import Button from '../components/Button'
import { IconArrowDown } from '../components/Icons'

const typeImagery = {
    title: "levende billeder",
    description: "Eks.: Youtube, Online streaming, DVD, Anden video mm.",
    types: [
        "Youtube", "Film", "TV-udsendelse", "Online streaming", "DVD", "Mobiloptagelse"
    ]
}

const typeAudible = {
    title: "lyd",
    description: "Eks.: Youtube (kun led), Online Streaming, CP, LP, Anden lydoptagelse mm.",
    types: [
        "Youtube (kun lyd)", "Musik(CD, LP, Kasettebånd mm. ", "Online streaming (Spotify, iTunes mm)", "Podcast", "Lydbog", "Radio"
    ]
}

const typeText = {
    title: "tekst",
    description: "Eks.: Trykt bog, e-bog, i-bog, Pdf, Tekst fra website, Blog mm.",
    types: [
        "Bog", "Artikel", "Afsnit i bog", "Website/Internetkilde", "Blog", "Tidsskrift", "Opgave", "Online document (pdf, word)"
    ]
}

const typeVisual = {
    title: "visuelt",
    description: "Eks.: Foto, Online billede, Illustrationer, Malerier, Tegneserie osv.",
    types: [
        "Foto", "Online billede", "Illustration", "Maleri", "Kunstværk", "Tegneserie", "Eget optaget foto"
    ]
}

const navigationSections = [ typeImagery, typeAudible, typeText, typeVisual ]

const NavigationSection = ({ section }) => {
    return <li className="menu-list-item">
        <div className="menu-item-header">
            <h3>{section.title}</h3>
            <IconArrowDown />
        </div>
        <p>{section.description}</p>
        <ul className="navigation-list">
            {
                section.types.map(type => (
                    <li key={type}><Link to="/"> {type} </Link></li>)
                )
            }
        </ul>
    </li>
}

const Navigation = () => {
    return (
        <nav className="navigation">
            <div className="menu-header">
                <h3>Vælg din kilde her</h3>
                <Button>Luk alle</Button>
            </div>
            <ul className="menu-list">
                {
                    navigationSections.map(section => <NavigationSection key={section.title} section={section} />)
                }
            </ul>
        </nav>
    )
}

export default Navigation
