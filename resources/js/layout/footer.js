import React from 'react'
import Logo from '../components/logo'

const Footer = () => <footer className="site-footer">
    <div className="site-footer-top">
        <Logo color="text-color-dark" />
        <div>
            <p className="text-heading-01 text-color-secondary">Lorem ipsum delle merri con filli hankat, pro famillia della bericondorado</p>
            <ul className="site-footer-list">
                <li className="text-heading-01 text-color-sky">Kontakt</li>
                <li className="text-heading-01 text-color-sky">FAQ</li>
                <li className="text-heading-01 text-color-sky">Cookie Policy</li>
            </ul>
        </div>
    </div>
    <div className="site-footer-bottom ">
        <p className="text-footer-label text-color-secondary">
            All rights Litteraturlistautomaten & Københavns Biblioteker 2019
        </p>
    </div>
</footer>

export default Footer