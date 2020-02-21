import React from 'react'
import { useHistory } from 'react-router-dom'
import { IconLogoBurger } from './Icons'

const Logo = ({ color = "text-color-light" }) => {
    const history = useHistory()

    const handleClick = (e) => {
        e.preventDefault()
        history.push("/")
    }

    return (
        <a onClick={handleClick} className="logo">
            <span className={`text-logo-01 ${color}`}>litteraturliste</span>
            <span className={`text-logo-02 ${color}`}>automaten</span>
            <span>
                <IconLogoBurger />
            </span>
        </a>
    )
}
export default Logo
