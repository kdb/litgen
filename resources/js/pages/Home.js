import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { useNavigate } from "react-router-dom";
import { IconPencil, IconTrash } from '../components/Icons'
import HeroBackground from '../../img/heroillustration.svg'
import Button, { ButtonIcon } from '../components/Button'
import { connect } from 'react-redux'
import citationTypes, { citationsSort } from '../types/citationTypes'
import { removeCitation, removeBibliography } from '../store/actions/actionsCitation'
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { ModalCopy, ModalDelete } from '../components/Modal';


const BibliographyItem = ({ listItem, navigate, handleDelete }) => {
    const { materialTitle, formatTitle, validation, data, id } = listItem
    const citationType = citationTypes.find(({ type }) => type === listItem.type)
    const citationReference = citationType && citationType.render && citationType.render(data)
    if (!citationType || !citationReference) {
        console.warn("Couldn't find citationType or create citationReference");
        console.log(listItem)
        return null
    }

    const title = formatTitle !== materialTitle ? `${formatTitle}: ${materialTitle}` : formatTitle
    return (
        <li className='main-list-item'>
            <div>
                <h3>{title}</h3>
                {
                    validation && <p className='main-list-rendered-reference' dangerouslySetInnerHTML={{ __html: citationReference.replace(/i>/g, 'em>') }} />
                }
                {!validation && (
                    <p className="warning">
                        <span>! Referencen mangler oplysninger for at være udfyldt korrekt. </span>
                        <Link to={`/rediger/${id}`} aria-label="Rediger kilde">
                            {'Tilføj de manglende oplysninger.'}
                        </Link>
                    </p>
                )}
            </div>
            <div className='main-list-buttons'>
                <ButtonIcon onClick={() => { navigate(`/rediger/${id}`) }} aria-label="Rediger reference">
                    <IconPencil />
                </ButtonIcon>
                <ButtonIcon onClick={handleDelete} aria-label="Slet reference">
                    <IconTrash />
                </ButtonIcon>
            </div>
        </li>
    )
}

const Home = ({ bibliography, removeCitation, removeBibliography }) => {
    const [state, setState] = useState({ modalCopy: false, modalDelete: false, modalMode: null })
    const navigate = useNavigate();
    function renderCitations() {
        const validCitations = Object.values(bibliography).filter(item => item.validation)
        const bibliographyFormatted = citationsSort(validCitations)
            .map(listItem => {
                const citationType = citationTypes.find(({ type }) => type === listItem.type)
                return citationType.render && citationType.render(listItem.data)
            })
        // Copying to clipboard below doesn't use the Clipboard API
        // (https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API)
        // because it doesn't yet work on Windows devices. This could be adjusted in the future.
        let container = document.createElement('div')
        container.innerHTML = bibliographyFormatted.join("<br /><br />");
        container.style.position = 'fixed';
        container.style.pointerEvents = 'none';
        container.style.opacity = 0;
        document.body.appendChild(container);
        window.getSelection().removeAllRanges();
        let range = document.createRange();
        range.selectNode(container);
        window.getSelection().addRange(range);
        document.execCommand('copy');
        document.body.removeChild(container);
    }


    const setModalOpen = (stateKey, modalMode = null, citationId) => {
        setState({ ...state, modalMode, citationId, [stateKey]: true })
    }

    const setModalClose = (stateKey) => {
        setState({ ...state, [stateKey]: false })
    }

    return (
        <div className='main-home'>
            <Helmet><title>Litteraturlisteautomaten</title></Helmet>
            <ModalCopy active={state.modalCopy} handleModalClose={() => setModalClose("modalCopy")} />
            <ModalDelete
                active={state.modalDelete}
                handleModalClose={() => setModalClose("modalDelete")}
                handleModalDeleteBibliography={removeBibliography}
                handleModalDeleteCitation={removeCitation}
                modalMode={state.modalMode}
                citationId={state.citationId}
            />
            <div className='main-hero'>
                <img src={HeroBackground} role="presentation" alt="Visuel illustration af kildetyper" />
                <h1>Start din litteraturliste her</h1>
                <h2>
                    Vælg en kilde fra menuen og opret en reference
                </h2>
                <p>
                    (Alle kilder vil blive vist i APA-format og eksporteret i
                    alfabetisk rækkefølge)
                </p>
            </div>
            <div id="content">
                <div className='main-nav'>
                    <div className='nav-header'>
                        <h3>Din litteraturliste</h3>
                    </div>
                    <div className='nav-buttons'>
                        {Object.keys(bibliography).length > 0 && (<Button aria-label="Ryd din litteraturliste" outline onClick={() => setModalOpen("modalDelete", "list")} >
                            Slet liste
                        </Button>)}
                        <CopyToClipboard text={renderCitations()} onCopy={() => setModalOpen("modalCopy")}>
                            <Button aria-label="Kopier din litteraturliste">
                                Kopier liste
                            </Button>
                        </CopyToClipboard>
                    </div>
                </div>
                <ul className='main-list'>
                    {Object.values(bibliography).map(listItem => (
                        <BibliographyItem
                            key={listItem.id}
                            listItem={listItem}
                            navigate={navigate}
                            handleDelete={() => setModalOpen("modalDelete", "citation", listItem.id)}
                        />
                    ))}
                </ul>
                <div className='main-bottom'>
                    <CopyToClipboard text={renderCitations()} onCopy={() => setModalOpen("modalCopy")}>
                        <Button>
                            Kopier liste
                        </Button>
                    </CopyToClipboard>
                </div>
            </div>
        </div>
    )
}

const mapStateToProps = ({ reducerBibliography }) => ({ bibliography: reducerBibliography })

export default connect(mapStateToProps, { removeCitation, removeBibliography })(Home)
