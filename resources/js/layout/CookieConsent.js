import React, { useState } from 'react'
import { connect } from 'react-redux'
import { acceptCookies, rejectCookies, resetCookies, popoutOpen } from '../store/actions/actionsPopout'
import { Button } from '../components/Button'
import FocusTrap from "focus-trap-react";
import { cookiepolicy } from '../data/siteContent'

const CookieConsent = ({ acceptCookies, rejectCookies, resetCookies, popoutOpen, cookieState }) => {
    // If the cookiestate is unset, default to show cookie banner.
    const [open, setOpen]  = useState(cookieState === null)

    // The reset button should only close the popup when pulling back consent.
    const resetOpen = cookieState !== true

    const onKeyDown = (key) => {
        if (key === "Escape") {
            setOpen(!open)
        }
    };

    return (
        <FocusTrap active={open}>
            <div className={`cookie-container ${open ? "" : "hidden"}`} onKeyDown={(e) => {onKeyDown(e.key)}}>
                <button className="tab" onClick={() => {setOpen(!open)}} aria-expanded={open}  aria-labelledby="cookie_vindue">
                    Samtykkeindstillinger
                </button>
                <div className="content" aria-hidden={open ? null : "true"} aria-label="Samtykke indstillinger vindue" id="cookie_vindue">
                    <div className="reset"
                        aria-hidden={cookieState === null ? "true" : null}
                        style={{display: cookieState === null ? "none": "inherit"}}
                    >
                        <div>
                            <Button tabIndex={open ? "0" : "-1"} onClick={() => {setOpen(resetOpen);resetCookies()}}>{ cookieState === true ? "Træk samtykke tilbage" : "Giv samtykke" }</Button>
                        </div>
                    </div>
                    <div className="description"
                        aria-hidden={cookieState !== null ? "true" : null}
                        style={{display: cookieState !== null ? "none": "inherit"}}
                    >
                        <div className="description-text">
                            <h3>Cookies på Litteraturlisteautomaten.</h3>
                            <p>Vi bruger statistikcookies til at få viden om, hvordan brugerne anvender Litteraturlisteautomaten. Den viden gør det lettere at videreudvikle sitet til gavn for dig som bruger.</p>
                            <p>Du kan altid ændre dine valg om cookies ved at klikke på tabben ”Samtykkeindstillinger”.</p>
                            <a href="#" onClick={() => {popoutOpen(cookiepolicy)}}>Læs om sitets cookiepolitik</a>
                        </div>
                        <div>
                            <Button onClick={() => {setOpen(false); acceptCookies()}}>Accepter cookies</Button>
                            <Button onClick={() => {setOpen(false); rejectCookies()}}>Afvis cookies</Button>
                        </div>
                    </div>
                </div>
            </div>
        </FocusTrap>
    )
}

function mapStateToProps (store) {
    return {
        cookieState: store.reducerPopout.cookieAccepted
    }
}

export default connect(mapStateToProps, { acceptCookies, rejectCookies, resetCookies, popoutOpen })(CookieConsent)
