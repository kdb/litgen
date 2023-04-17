import React, { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet'
import Page404 from './Page404'
import Button from '../components/Button'
import { ModalConfirmation } from '../components/Modal'
import { saveCitation } from '../store/actions/actionsCitation'
import { connect } from 'react-redux'
import citationTypes from '../types/citationTypes'
import { v4 as uuidv4 } from 'uuid';
import { Sections } from '../types/sectionsTypes'
import Banner from '../layout/Banner'
import { validateCitations } from '../util/validation'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

export const Citation = (props) => {
    // const { match, saveCitation, bibliography, navigate } = props
    // const { type, id } = match.params

    const { saveCitation, bibliography } = props
    const navigate = useNavigate();
    const location = useLocation();
    // const match = useMatch(location.pathname);
    const { type, id } = useParams();
    const CREATE_MODE = Boolean(type)
    const EDIT_MODE = Boolean(id)
    const [modalActive, handleModalState] = useState(false)
    const [showInputWarnings, handleShowWarning] = useState(EDIT_MODE)
    const [isbnImportedData, setIsbnImportedData] = useState(null);

    let citationState = {}
    let citationType = null

    if (CREATE_MODE) {
        citationType = citationTypes.find(bib => bib.urlSlug === type)
    }

    if (EDIT_MODE) {
        if (!bibliography[id]) {
            return <Page404 />
        }

        citationType = citationTypes.find(({ type }) => type === bibliography[id].type)
        citationState = bibliography[id].data
    }

    if (!citationType) {
        return <Page404 />
    }

    const handleCitationChange = (elementState) => {
        citationState = { ...citationState, ...elementState }
    }

    const handleCitationSave = () => {
        const { type, materialTitle, formatTitle } = citationType
        const valid = validateCitations(citationState, citationType)

        const newCitationState = {
            id: uuidv4(),
            type,
            materialTitle,
            formatTitle,
            data: citationState,
            validation: valid,
            sortKey: (valid && citationType.sortKey ? citationType.sortKey(citationState) : null)
        }

        if (EDIT_MODE) {
            newCitationState.id = bibliography[id].id
        }
        saveCitation(newCitationState)
        navigate('/')
    }

    const handleButtonSave = () => {
        validateCitations(citationState, citationType)
            ? handleCitationSave()
            : handleModalState(true)
    }

    const handleStay = () => {
        handleModalState(false)
        handleShowWarning(true)
    }

    useEffect(() => {
        window.scrollTo(0, 0)
        if (location.pathname === "/opret/:type") {
            handleShowWarning(false)
        }
    }, [location.pathname])
    const materialType = citationTypes
        .filter(({ materialType }) => materialType === citationType.materialType)

    return (
        <div className="citation-container">
            <Helmet><title>{CREATE_MODE ? "Litteraturlisteautomaten - Opret reference" : "Litteraturlisteautomaten - Rediger reference"}</title></Helmet>
            <div className="citation-banner" id="content">
                <Banner
                    citationType={citationType}
                    materialType={materialType}
                    navigate={navigate}
                    bibliography={bibliography}
                    setIsbnImportedData={setIsbnImportedData}
                    isbnImportedData={isbnImportedData}
                />
            </div>
            <div className={`citation-element ${showInputWarnings ? "input-warnings" : ""}`}>
                <Sections
                    onStateUpdate={handleCitationChange}
                    citationType={citationType}
                    initialCitationState={citationState}
                    pathname={location.pathname}
                    isbnImportedData={isbnImportedData}
                />
            </div>
            <div className="citation-cta">
                <Button onClick={handleButtonSave}> Gem </Button>
            </div>
            <ModalConfirmation
                active={modalActive}
                handleCitationSave={handleCitationSave}
                handleStay={handleStay}
            />
        </div>
    )
}

const mapStateToProps = ({ reducerBibliography }) => ({ bibliography: reducerBibliography })
export default connect(mapStateToProps, { saveCitation })(Citation)
