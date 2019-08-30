import React from 'react'
import Logo from '../components/Logo'
import { Link } from 'react-router-dom'

const Footer = () => <footer className="footer">
    <div className="footer-top">
        <Logo color="text-color-dark" />
        <div>
            <p>Bibliotekernes hjælp til din litteraturliste</p>
            <ul className="footer-list">
                <li><Link to="/">Kontakt</Link></li>
                <li><Link to="/">Hjælp</Link></li>
                <li><Link to="/">Cookiepolitik</Link></li>
            </ul>
        </div>
    </div>
    <div className="footer-bottom">
        <p>Litteraturlistautomaten {new Date().getFullYear()}</p>
    </div>
</footer>

export default Footer
