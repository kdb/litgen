import React, { useState, useEffect } from 'react'
import useFetch  from 'fetch-suspense';
import { ButtonIcon } from '../components/Button'

export const HelpButton = (props) => {
    const {sectionType, citationType} = props

    const [open, setOpen] = useState(false)

    const toggleState = () => {
        setOpen(!open)
    }

    const { text } = useFetch('/help-data/' + sectionType + '/' + citationType)

    return (
        text &&
            <div className={open ? 'help shown' : 'help hidden'}>
                <ButtonIcon
                    className="help-button"
                    data-help-id={sectionType + '/' + citationType}
                    onClick={toggleState}
                >
                    ?
                </ButtonIcon>
                <div className="text" dangerouslySetInnerHTML={{ __html: text }} />
            </div>
    )
}
