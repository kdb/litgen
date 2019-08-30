import React from 'react'

import { ButtonIcon, Button } from './Button'
import { IconClose, IconCheckmark } from './Icons'

export const ModalCopy = ({ handleModalClose, active }) => {
    return (
        <div className={`${active ? 'modal-active' : ''} modal-outer-container `}>
            <div className="modal-inner-container">
                <ButtonIcon className="modal-close-icon" onClick={handleModalClose}>
                    <IconClose />
                </ButtonIcon>
                <h2>Kopieret</h2>
                <p>Din referenceliste er nu kopieret til din udklipsholder i <strong>alfabetiseret rækkefølge.</strong></p>
                <p>Du kan nu sætte den ind i din opgave</p>
                <ButtonIcon className="modal-accept-icon" onClick={handleModalClose}>
                    <IconCheckmark width="60" height="60" />
                </ButtonIcon>
            </div>
        </div>
    )
}

export const ModalConfirmation = ({ handleModalState, handleCitationSave, active }) => {
    return (
        <div className={`${active ? 'modal-active' : ''} modal-outer-container `}>
            <div className="modal-inner-container">
                <ButtonIcon className="modal-close-icon" onClick={() => {}}>
                    <IconClose onClick={() => handleModalState(false)} />
                </ButtonIcon>
                <h2>Er du sikker?</h2>
                <p>Du har ikke udfyldt alle påkrævet felter.</p>
                <p>Når alle felter ikke er udfyldt, kan vi ikke konstruere referencen.</p>
                <div className="buttons">
                    <Button onClick={() => {
                        handleCitationSave()
                        handleModalState(false)
                    }}>
                        Gem alligevel
                    </Button>
                    <Button outline onClick={() => handleModalState(false)}>
                        Bliv på siden
                    </Button>
                </div>
            </div>
        </div>
    )
}

export const ModalDelete = ({ handleModalState, handleModalDeleteBibliography, handleModalDeleteCitation, handleModalClose, active, modalMode = 'citation', citationId }) => {
    return (
        <div className={`${active ? 'modal-active' : ''} modal-outer-container `}>
            <div className="modal-inner-container">
                <ButtonIcon className="modal-close-icon" onClick={() => {}}>
                    <IconClose onClick={() => handleModalState(false)} />
                </ButtonIcon>
                <h2>{`Slet ${modalMode === 'citation' ? "reference" : 'referenceliste'}`}</h2>
                <p>{`Følgende handling sletter din ${modalMode === 'citation' ? "reference" : 'referenceliste'}.`}</p>
                <p>Du kan <strong>ikke</strong> fortryde følgende handling.</p>
               <div className="buttons">
                    <Button outline onClick={handleModalClose}>
                        Fortryd
                    </Button>
                    <Button className="btn-danger" onClick={() => {
                        modalMode === 'citation'
                            ? handleModalDeleteCitation(citationId)
                            : handleModalDeleteBibliography()
                        handleModalClose()
                    }}>
                        {`Slet ${modalMode === 'citation' ? "reference" : 'referenceliste'}`}
                    </Button>
                </div>
            </div>
        </div>
    )
}