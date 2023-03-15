import React, { useEffect, useRef } from 'react'
import FocusTrap from "focus-trap-react";
import { ButtonIcon, Button } from './Button'
import { IconClose, IconCheckmark } from './Icons'

export function focusElement (refCurrent) {
    if (!refCurrent) return

    if (refCurrent) {
        refCurrent.tabIndex = 0
        refCurrent.focus()
    } else {
        refCurrent.tabIndex = -1
        refCurrent.focus()
    }
}

export const ModalCopy = ({ handleModalClose, active }) => {
    const ref = useRef(null)
    const onKeyDown = (key) => {
        if (key === "Escape") {
            handleModalClose();
        }
    };

    useEffect(() => {
        focusElement(ref.current)
    }, [active, ref])

    return (
        <div ref={ref} className={`${active ? 'modal-active' : ''} modal-outer-container `}>
            <FocusTrap active={active}>
                <div className="modal-inner-container" onKeyDown={(e) => {onKeyDown(e.key)}}>
                    <ButtonIcon className="modal-close-icon" onClick={handleModalClose} aria-label="Luk vindue">
                        <IconClose />
                    </ButtonIcon>
                    <h2>Kopieret</h2>
                    <p>Din referenceliste er nu kopieret til din udklipsholder i <strong>alfabetiseret rækkefølge.</strong></p>
                    <p>Du kan nu sætte den ind i din opgave</p>
                    <ButtonIcon className="modal-accept-icon" onClick={handleModalClose} aria-label="Luk vindue">
                        <IconCheckmark width="60" height="60" />
                    </ButtonIcon>
                </div>
            </FocusTrap>
        </div>
    )
}

export const ModalConfirmation = ({ handleCitationSave, handleStay, active }) => {
    const ref = useRef(null)
    const onKeyDown = (key) => {
        if (key === "Escape") {
            handleStay();
        }
    };

    useEffect(() => {
        focusElement(ref.current)
    }, [active, ref])

    return (
        <div ref={ref} className={`${active ? 'modal-active' : ''} modal-outer-container `}>
            <FocusTrap active={active}>
                <div className="modal-inner-container" onKeyDown={(e) => {onKeyDown(e.key)}}>
                    <ButtonIcon className="modal-close-icon" onClick={handleStay}>
                        <IconClose />
                    </ButtonIcon>
                    <h2>Vil du virkelig gemme?</h2>
                    <p>Du har ikke udfyldt de felter, der kræves for at lave referencen.</p>
                    <p>Hvis du gemmer nu, kan du altid tilføje de manglende oplysninger senere.</p>
                    <div className="buttons">
                        <Button onClick={handleCitationSave}>
                            Gem alligevel
                        </Button>
                        <Button outline onClick={handleStay}>
                            Bliv på siden
                        </Button>
                    </div>
                </div>
            </FocusTrap>
        </div>
    )
}

export const ModalDelete = ({ handleModalDeleteBibliography, handleModalDeleteCitation, handleModalClose, active, modalMode = 'citation', citationId }) => {
    const ref = useRef(null)
    const onKeyDown = (key) => {
        if (key === "Escape") {
            handleModalClose();
        }
    };

    useEffect(() => {
        focusElement(ref.current)
    }, [active, ref])

    return (

            <div ref={ref} className={`${active ? 'modal-active' : ''} modal-outer-container `}>
                <FocusTrap active={active}>
                <div className="modal-inner-container" onKeyDown={(e) => {onKeyDown(e.key)}}>
                    <ButtonIcon className="modal-close-icon" onClick={handleModalClose} >
                        <IconClose />
                    </ButtonIcon>
                    <h2>{`Slet ${modalMode === 'citation' ? "reference" : 'litteraturliste'}`}</h2>
                    <p>{`Vil du virkelig slette ${modalMode === 'citation' ? "referencen" : 'litteraturlisten'}?`}</p>
                    <p>Du kan <strong>ikke</strong> fortryde handlingen.</p>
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
                            {`Slet ${modalMode === 'citation' ? "reference" : 'litteraturliste'}`}
                        </Button>
                    </div>
                </div>
                </FocusTrap>
            </div>

    )
}
