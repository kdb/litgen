import React from 'react'
import { connect } from 'react-redux'
import { acceptCookies, popoutOpen } from '../store/actions/actionsPopout'
import { ButtonIcon, Button } from '../components/Button'
import { IconClose } from '../components/Icons'

const CookieConsent = ({ acceptCookies, popoutOpen , cookieAccepted }) => {
    return (
        <div
            aria-hidden={cookieAccepted ? "true" : null}
            className={`cookie-container ${cookieAccepted ? "accepted" : ""}`}
            style={{display: cookieAccepted ? "none": "inherit"}}>
            <ButtonIcon className="close" onClick={acceptCookies} >
                <IconClose width="40" height="40"/>
            </ButtonIcon>
            <div className="description">
                <div className="description-text">
                    <h3>Cookies på Litteraturlisteautomaten.</h3>
                    <p>Vi bruger cookies for at kunne give dig en bedre brugeroplevelse. Når du klikker videre på siden, accepterer du dette.</p>
                </div>
                <div>
                    <Button onClick={acceptCookies}>Accepter</Button>
                    <Button outline onClick={() => {popoutOpen("Cookiepolitik")}}>Læs om sitets cookiepolitik</Button>
                </div>
            </div>
        </div>
    )
}

function mapStateToProps (store) {
    return {
        cookieAccepted: store.reducerPopout.cookieAccepted
    }
}

export default connect(mapStateToProps, { acceptCookies, popoutOpen })(CookieConsent)
