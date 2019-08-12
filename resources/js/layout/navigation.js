import React from 'react'
import { Link } from 'react-router-dom'

import Button from '../components/button'
import { IconArrowDown } from '../components/icons'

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
    return <div className="site-navigation-menu-item">
        <div className="site-navigation-menu-item-header">
            <h3 className="text-heading-03 text-uppercase text-color-main">{section.title}</h3>
            <IconArrowDown />
        </div>
        <p className="text-heading-01 text-color-dark text-italic">{section.description}</p>
        <ul className="site-navigation-menu-item-links">
            {
                section.types.map(type => (
                    <Link 
                        key={type} 
                        className="text-heading-01 text-color-main"
                        to="/">
                        {type}
                    </Link>)
                )
            }
        </ul>
    </div>
}

const Navigation = () => {
    return (
        <nav className="site-navigation">
            <div className="site-navigation-menu-header">
                <h3 className="text-heading-03 text-uppercase text-color-secondary">Vælg din kilde her</h3>
                <Button>Luk alle</Button>
            </div>
            <div>
                {
                    navigationSections.map(section => <NavigationSection key={section.title} section={section} />)
                }
            </div>
        </nav>
    )
}

export default Navigation