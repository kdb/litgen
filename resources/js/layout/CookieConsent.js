import React, { useState } from 'react'
import { connect } from 'react-redux'
import { acceptCookies, rejectCookies, resetCookies, popoutOpen } from '../store/actions/actionsPopout'
import { ButtonIcon, Button } from '../components/Button'
import { IconClose } from '../components/Icons'
import { cookiepolicy } from '../data/siteContent'

const CookieConsent = ({ acceptCookies, rejectCookies, resetCookies, popoutOpen, cookieState }) => {
    // If the cookiestate is unset, default to show cookie banner.
    const [open, setOpen]  = useState(cookieState === null)

    // The reset button should only close the popup when pulling back consent.
    const resetOpen = cookieState !== true
    return (
        <div className={`cookie-container ${open ? "" : "hidden"}`} >
            <button className="tab" onClick={() => {setOpen(!open)}}>
                Samtykkeindstillinger
            </button>
            <div className="content" aria-hidden={open ? null : "true"}>
                <div className="reset"
                     aria-hidden={cookieState === null ? "true" : null}
                     style={{display: cookieState === null ? "none": "inherit"}}
                >
                    <div>
                        <Button onClick={() => {setOpen(resetOpen);resetCookies()}}>{ cookieState === true ? "Træk samtykke tilbage" : "Giv samtykke" }</Button>
                    </div>
                </div>
                <div className="description"
                     aria-hidden={cookieState !== null ? "true" : null}
                     style={{display: cookieState !== null ? "none": "inherit"}}
                >
                    <div className="description-text">
                        <h3>Cookies på Litteraturlisteautomaten.</h3>
                        <p>Vi bruger cookies for at kunne give dig en bedre brugeroplevelse. Når du klikker videre på siden, accepterer du dette.</p>
                        <a href="#" onClick={() => {popoutOpen(cookiepolicy)}}>Læs om sitets cookiepolitik</a>
                    </div>
                    <div>
                        <Button onClick={() => {setOpen(false); acceptCookies()}}>Accepter</Button>
                        <Button onClick={() => {setOpen(false); rejectCookies()}}>Afvis</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

function mapStateToProps (store) {
    return {
        cookieState: store.reducerPopout.cookieAccepted
    }
}

export default connect(mapStateToProps, { acceptCookies, rejectCookies, resetCookies, popoutOpen })(CookieConsent)
