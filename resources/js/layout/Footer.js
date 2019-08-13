import React from 'react'
import Logo from '../components/Logo'
import { Link } from 'react-router-dom'

const Footer = () => <footer className="footer">
    <div className="footer-top">
        <Logo color="text-color-dark" />
        <div>
            <p>Lorem ipsum delle merri con filli hankat, pro famillia della bericondorado</p>
            <ul className="footer-list">
                <li><Link to="/">Kontakt</Link></li>
                <li><Link to="/">FAQ</Link></li>
                <li><Link to="/">Cookie Policy</Link></li>
            </ul>
        </div>
    </div>
    <div className="footer-bottom">
        <p>All rights Litteraturlistautomaten & Københavns Biblioteker 2019</p>
    </div>
</footer>

export default Footer
