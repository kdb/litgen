import React, { useState } from 'react'
import { withRouter } from 'react-router-dom'

import { IconPencil, IconTrash } from '../components/Icons'

import HeroBackground from '../../img/heroillustration.svg'

import Button, { ButtonIcon } from '../components/Button'
import { connect } from 'react-redux'

import { removeCitation } from '../store/actions/actionsCitation'

import { copyToClipboard } from '../util/clipboard'
import { Modal } from '../components/Modal'

const BibliographyItem = ({ listItem, removeCitation, history }) => {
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
                <ButtonIcon onClick={() => { removeCitation(listItem.id) }}>
                    <IconTrash/>
                </ButtonIcon>
            </div>
        </li>
    )
}

const Home = ({bibliography, removeCitation, history}) => {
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
                        <BibliographyItem
                            key={listItem.id}
                            listItem={listItem}
                            removeCitation={removeCitation}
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

export default connect(mapStateToProps, { removeCitation })(withRouter(Home))
