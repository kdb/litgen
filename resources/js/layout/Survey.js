import React, { useState, useEffect } from 'react'
import { ButtonIcon } from '../components/Button'
import { IconClose } from '../components/Icons'
import { motion } from "framer-motion"
import { useDispatch, useSelector } from 'react-redux'
import { setSurveyStatus } from '../store/actions/actionsPopout'

/**
 * Pop-up window asking the visitors wether they want to participate in a survey.
 */
function Survey  ()  {
    /**
     * REMOVE NEXT LINE WHEN READY TO LAUNCH SURVEY
     */
    return null
    const [isOpen, setOpen] = useState(false)
    const {cookieAccepted, surveyShowed} = useSelector(store => store.reducerPopout)
    const dispatch = useDispatch()

    useEffect(() => {
        /**
         * Show the visitors the pop-up survey, if they have accepted cookies, and haven't been asked before.
         */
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
            <h3>Vil du hjælpe os med at gøre Litteraturlisteautomaten endnu bedre?</h3>
            <p>Svar på spørgeskemaet og hjælp os med viden om hvordan du oplever og bruger Litteraturlisteautomaten. Det tager 3-5 minutter at besvare.</p>
            <a href="https://bibliotek.kk.dk/" target="_blank" onClick={closeSurvey}><button className="btn">Svar på spø<rgeskema></rgeskema></button></a>
        </motion.div>
    )
}

export default Survey
