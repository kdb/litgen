import React from 'react'
import { popoutOpen } from '../store/actions/actionsPopout'
import { ButtonIcon } from '../components/Button'
import Logo from '../components/Logo'
import { connect } from 'react-redux'

const Footer = ({ popoutOpen }) => <footer className="footer">
    <div className="footer-top">
        <Logo color="text-color-dark" />
        <div>
            <p>Bibliotekernes hjælp til din litteraturliste</p>
            <ul className="footer-list">
                <li> <ButtonIcon onClick={() => popoutOpen("Kontakt")}>Kontakt</ButtonIcon></li>
                <li> <ButtonIcon onClick={() => popoutOpen("FAQ")}>FAQ</ButtonIcon></li>
                <li> <ButtonIcon onClick={() => popoutOpen("Cookiepolitik")}>Cookiepolitik</ButtonIcon></li>
            </ul>
        </div>
    </div>
    <div className="footer-bottom">
        <p>All rights Litteraturlistautomaten & Københavns Biblioteker 2019</p>
    </div>
</footer>


export default connect(null, { popoutOpen })(Footer)