import React, { useState } from 'react'
import { ButtonIcon } from '../components/Button'
import { IconClose } from '../components/Icons'

export const HelpButton = (props) => {
    const {sectionType, citationType} = props

    const [state, setOpen] = useState({open: false, text: null})
    const { open, text } = state
    const toggleState = () => {
        if (state.text === null) {
            fetch('/help-data/' + sectionType + '/' + citationType)
                .then(res => res.json())
                .then(res => setOpen({ open: !state.open, text: res.text }))
        } else {
            setOpen({...state, open: !state.open})
        }
    }

    return (
            <div className={open ? 'help shown' : 'help hidden'} >
                {open ? (
                        <ButtonIcon onClick={toggleState} style={{padding: "0px"}} aria-pressed={open}>
                            <IconClose bgColor="black" strokeColor="white" width="22" height="22"  />
                        </ButtonIcon>
                    ) : (
                        <ButtonIcon
                            className="help-button"
                            data-help-id={sectionType + "/" + citationType}
                            onClick={toggleState}
                            aria-label="Yderligere informationer om feltet"
                            aria-pressed={open}
                        >
                            ?
                        </ButtonIcon>
                    )}
               {
                    text 
                    ? <div className="text" dangerouslySetInnerHTML={{ __html: text }} />
                    : <div className="text empty">Ingen beskrivelse</div>
               }
            </div>
    )
}
