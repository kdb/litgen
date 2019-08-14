import React from 'react'
import { Link } from 'react-router-dom'

import { IconPencil, IconTrash } from '../components/Icons'

import HeroBackground from '../../img/heroillustration.svg'

import Button, { ButtonIcon } from '../components/Button'
import { connect } from 'react-redux'

const literatureList = [
    {
        id: '12nkl123n12l',
        type: 'Tekst / trykt bog',
        reference:
            'Bennike, S., Nyborg, L. & Trangbæk Hammer, M. (2005). Faglige forbindelser i dansk: Sprog, litteratur og film. [Frederiksberg], Dansklærerforeningens Forlag.',
        warnings: undefined
    },
    {
        id: '12nkl123n15',
        type: 'Tekst / trykt bog',
        reference:
            'Bennike, S., Nyborg, L. & Trangbæk Hammer, M. (2005). Faglige forbindelser i dansk: Sprog, litteratur og film. [Frederiksberg], Dansklærerforeningens Forlag.',
        warnings: undefined
    },
    {
        id: '12nkl123n36l',
        type: 'Tekst / blog',
        reference:
            'Stougård, N. (2019, 8. maj). Finalen. [blogindlæg] Lokaliseret på: http://www.nikolinest.dk/finalen.html',
        warnings: undefined
    },
    {
        id: '12nkl123n16l',
        type: 'Tekst / webside',
        reference:
            'Holten, N. (2008, 20. februar). Etik. Lokaliseret d. 23. november 2009 på: http://fysio.dk/fafo/Etik/',
        warnings: undefined
    },
    {
        id: '12nkl123n26l',
        type: 'Tekst / trykt bog',
        reference: 'Bennike, S., Nyborg, L. & Trangbæk Hammer, M. (2005). ',
        warnings: '! Denne kilde mangler info for at være udfyldt korrekt.'
    },
    {
        id: '12nkl123n19l',
        type: 'Tekst / webside',
        reference:
            'Skov, A. (2007). Referér korrekt!: Om udarbejdelse af bibliografiske referencer. København: Danmarks Biblioteksskole. Lokaliseret den 22. september 2009 på: http://vip.db.dk/tutorials/referencer/default.htm',
        warnings: undefined
    }
]

const LiteratureItem = ({ listItem }) => {
    return (
        <li className='main-list-item'>
            <div>
                <h3>{listItem.type}</h3>
                <p>{listItem.reference}</p>
                {listItem.warnings && (
                    <p>
                        {listItem.warnings}
                        <Link to='/'>
                            {' Klik her eller på blyanten og ret kilde'}
                        </Link>
                    </p>
                )}
            </div>
            <div className='main-list-buttons'>
                <ButtonIcon>
                    <IconPencil />
                </ButtonIcon>
                <ButtonIcon>
                    <IconTrash />
                </ButtonIcon>
            </div>
        </li>
    )
}

const Home = ({bibliography}) => {
    return (
        <div className='main-home'>
            <div className='main-hero'>
                <img src={HeroBackground} alt='' />
                <h1>Start din litteraturliste her</h1>
                <h2>
                    Find din kilde ude til venstre, så kommer du automatisk
                    igang
                </h2>
                <p>
                    (Alle kilder vil blive vist i APA-format og eksporteret i
                    alfabetisk rækkefølge)
                </p>
            </div>
            <div>
                <nav className='main-nav'>
                    <div className='nav-header'>
                        <ButtonIcon>
                            <IconPencil />
                        </ButtonIcon>
                        <ButtonIcon>
                            <IconTrash />
                        </ButtonIcon>
                        <h3>Din liste</h3>
                    </div>
                    <div className='nav-buttons'>
                        <Button outline>
                            Vis efter A - Å
                        </Button>
                        <Button>Kopier liste</Button>
                    </div>
                </nav>
                <ul className='main-list'>
                    {/* {literatureList.map(listItem => (
                        <LiteratureItem key={listItem.id} listItem={listItem} />
                    ))} */}
                    {
                        bibliography.map(item => {
                           return (
                            <li>
                                <h3>Type: {item.type}</h3>
                                <p>
                                    Fields: {JSON.stringify(item.fields)}
                                </p>
                            </li>
                           )
                        })
                    }
                </ul>
                <div className='main-bottom'>
                    <Button outline>Kopier liste</Button>
                </div>
            </div>
        </div>
    )
}


function mapStateToProps (store) {
    return {
        bibliography: store.reducerBibliography.bibliography
    }
}

export default connect(mapStateToProps)(Home)
