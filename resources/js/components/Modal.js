import React from 'react'

import { ButtonIcon } from './Button'
import { IconClose, IconCheckmark } from './Icons'

export const Modal = ({ handleModalClose, active }) => {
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