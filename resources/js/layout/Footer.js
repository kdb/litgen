import React from 'react'
import { popoutOpen } from '../store/actions/actionsPopout'
import { ButtonIcon } from '../components/Button'
import Logo from '../components/Logo'
import { connect } from 'react-redux'

import { about, help, contact, cookiepolicy } from '../data/siteContent'

const Footer = ({ popoutOpen }) => <footer className="footer">
    <div className="footer-top">
        <Logo color="text-color-dark" />
        <div>
            <p>Bibliotekernes hjælp til din litteraturliste</p>
            <ul className="footer-list">
                <li> <ButtonIcon onClick={() => popoutOpen(help)}>Hjælp</ButtonIcon></li>
                <li> <ButtonIcon onClick={() => popoutOpen(about)}>Om litteraturlisteautomaten</ButtonIcon></li>
                <li> <ButtonIcon onClick={() => popoutOpen(cookiepolicy)}>Cookiepolitik</ButtonIcon></li>
                <li> <a target="_blank" href="https://was.digst.dk/litteraturlisteautomaten-dk">Tilgængelighedserklæring</a></li>
                <li> <ButtonIcon onClick={() => popoutOpen(contact)}>Kontakt</ButtonIcon></li>
            </ul>
        </div>
    </div>
    <div className="footer-bottom">
        <p>litteraturlisteautomaten {new Date().getFullYear()}</p>
    </div>
</footer>


export default connect(null, { popoutOpen })(Footer)