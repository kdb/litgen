import React from 'react'
import { Link } from 'react-router-dom'
import { IconLogoBurger } from './icons'

const Logo = ({ color = "text-color-light" }) => {
    return (
        <Link to="/">
            <span className={`text-logo-01 text-uppercase ${color}`}>litteraturliste</span>
            <span className={`text-logo-02 text-uppercase ${color}`}>automaten</span>
            <IconLogoBurger />
        </Link>
    )
}
export default Logo