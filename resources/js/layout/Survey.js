import React, { useState, useEffect } from 'react'
import { ButtonIcon } from '../components/Button'
import { IconClose } from '../components/Icons'
import { motion } from "framer-motion"
import { useDispatch, useSelector } from 'react-redux'
import { setSurveyStatus } from '../store/actions/actionsPopout'

function Survey  ()  {
    const [isOpen, setOpen] = useState(false)
    const {cookieAccepted, surveyShowed} = useSelector(store => store.reducerPopout)
    const dispatch = useDispatch()

    useEffect(() => {
        if (cookieAccepted && !surveyShowed) {
            setOpen(true)
        } else {
            setOpen(false)
        }
    }, [cookieAccepted, surveyShowed])

    const closeSurvey = () => dispatch(setSurveyStatus(true))

    return (
        <motion.div className="survey"
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={{
            open: { opacity: 1, y: 0 },
            closed: { opacity: 0, y: "150%" },
          }}
        >
            <ButtonIcon className="modal-close-icon" onClick={closeSurvey}>
                <IconClose />
            </ButtonIcon>
            <h3>Vil du hjælpe os?</h3>
            <p>Deltag i et spørgeskema på bibliotek.kk.dk, således vi kan gøre litteraturlisteautomaten endnu bedre.</p>
            <a href="https://bibliotek.kk.dk/" target="_blank" onClick={closeSurvey}><button className="btn">Gå til spørgeskema</button></a>
        </motion.div>
    )
}

export default Survey
