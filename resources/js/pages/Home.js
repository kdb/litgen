import React, { useState } from 'react'
import { withRouter, Link } from 'react-router-dom'

import { IconPencil, IconTrash } from '../components/Icons'

import HeroBackground from '../../img/heroillustration.svg'

import Button, { ButtonIcon } from '../components/Button'
import { connect } from 'react-redux'

import citationTypes, { citationsSort } from '../types/citationTypes'

import { removeCitation, removeBibliography } from '../store/actions/actionsCitation'

import { copyToClipboard } from '../util/clipboard'
import { ModalCopy } from '../components/Modal'

const BibliographyItem = ({ listItem, removeCitation, history }) => {
    const { materialTitle, formatTitle, validation, data, id } = listItem
    const citationType = citationTypes.find(({type}) => type === listItem.type)
    const citationReference = citationType.render && citationType.render(data)
    if (!citationType || !citationReference) {
        console.warn("Couldn't find citationType or create citationReference");
        return null
    }

    const title = formatTitle !== materialTitle ? `${formatTitle}: ${materialTitle}` : formatTitle
    return (
        <li className='main-list-item'>
            <div>
                <h3>{title}</h3>
                {
                    validation && <p dangerouslySetInnerHTML={{__html: citationReference}} />
                }
                {!validation && (
                    <p className="warning">
                        <span>! Denne kilde mangler info for at være udfyldt korrekt.</span>
                        <Link to={`/rediger/${id}`}>
                            {' Klik her eller på blyanten og ret kilde'}
                        </Link>
                    </p>
                )}
            </div>
            <div className='main-list-buttons'>
                <ButtonIcon onClick={() => { history.push(`/rediger/${id}`) }}>
                    <IconPencil />
                </ButtonIcon>
                <ButtonIcon onClick={() => { removeCitation(id) }}>
                    <IconTrash/>
                </ButtonIcon>
            </div>
        </li>
    )
}

const Home = ({bibliography, removeCitation, removeBibliography, history}) => {
    const [state, setState] = useState({modalActive: false})

    const handleCopyToClipboard = () => {
        const validCitations = Object.values(bibliography).filter(item => item.validation)
        const bibliographyFormatted = citationsSort(validCitations)
              .map(listItem => {
                  const citationType = citationTypes.find(({type}) => type === listItem.type)
                  return citationType.render && citationType.render(listItem.data)
              })

        copyToClipboard(bibliographyFormatted.join("<br /><br />"))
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
            <ModalCopy active={state.modalActive} handleModalClose={setModalClose} />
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
                        <ButtonIcon onClick={removeBibliography}>
                            <IconTrash />
                        </ButtonIcon>
                        <h3>Din liste</h3>
                    </div>
                    <div className='nav-buttons'>
                        <Button outline>
                            Vis efter A - Å
                        </Button>
                        <Button onClick={ setModalOpen }>Kopier liste</Button>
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
                    <Button onClick={setModalOpen}>
                        Kopier liste
                    </Button>
                </div>
            </div>
        </div>
    )
}

const mapStateToProps = ({reducerBibliography}) => ({bibliography: reducerBibliography})

export default connect(mapStateToProps, { removeCitation, removeBibliography })(withRouter(Home))
