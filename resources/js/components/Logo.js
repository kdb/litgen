import React from 'react'
import { Link } from 'react-router-dom'
import { IconLogoBurger } from './Icons'

const Logo = ({ color = "text-color-light" }) => {
    return (
        <Link to="/" className="logo">
            <span className={`text-logo-01 ${color}`}>litteraturliste</span>
            <span className={`text-logo-02 ${color}`}>automaten</span>
            <span>
            <IconLogoBurger />
            </span>
        </Link>
    )
}
export default Logo
