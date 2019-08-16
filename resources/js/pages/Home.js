import React, { useState } from 'react'
import { withRouter } from 'react-router-dom'

import { IconPencil, IconTrash } from '../components/Icons'

import HeroBackground from '../../img/heroillustration.svg'

import Button, { ButtonIcon } from '../components/Button'
import { connect } from 'react-redux'

import { removeReference } from '../store/actions/actionsBibliography'

import { copyToClipboard } from '../util/clipboard'
import { Modal } from '../components/Modal'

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

const LiteratureItem = ({ listItem, removeReference, history }) => {
    return (
        <li className='main-list-item'>
            <div>
                <h3>{listItem.type}</h3>
                {/* <p>{listItem.reference}</p> */}
                <p>
                    {JSON.stringify(listItem.data)}
                </p>
                {/* {listItem.warnings && (
                    <p>
                        {listItem.warnings}
                        <Link to='/'>
                            {' Klik her eller på blyanten og ret kilde'}
                        </Link>
                    </p>
                )} */}
            </div>
            <div className='main-list-buttons'>
                <ButtonIcon onClick={() => { history.push(`/rediger/${listItem.id}`) }}>
                    <IconPencil />
                </ButtonIcon>
                <ButtonIcon onClick={() => { removeReference(listItem.id) }}>
                    <IconTrash/>
                </ButtonIcon>
            </div>
        </li>
    )
}

const Home = ({bibliography, removeReference, history}) => {
    const [state, setState] = useState({modalActive: false})
    
    const handleCopyToClipboard = () => {
        const bibliographyFormatted = Object.values(bibliography)
            .map(bib => bib.data)

        copyToClipboard(JSON.stringify(bibliographyFormatted))
    }


    const setModalOpen = () => {
        handleCopyToClipboard()
        setState({ modalActive: true})
    }
    
    const setModalClose = () => {
        setState({ modalActive: false})
    }
    return (
        <div className='main-home'>
            <Modal active={state.modalActive} handleModalClose={setModalClose} />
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
                        <Button onClick={ handleCopyToClipboard }>Kopier liste</Button>
                    </div>
                </nav>
                <ul className='main-list'>
                    {Object.values(bibliography).map(listItem => (
                        <LiteratureItem 
                            key={listItem.id} 
                            listItem={listItem} 
                            removeReference={removeReference} 
                            history={history}
                        />
                    ))}
                </ul>
                <div className='main-bottom'>
                    <Button outline onClick={setModalOpen}>
                        Kopier liste
                    </Button>
                </div>
            </div>
        </div>
    )
}

const mapStateToProps = ({reducerBibliography}) => ({bibliography: reducerBibliography})

export default connect(mapStateToProps, { removeReference })(withRouter(Home))
