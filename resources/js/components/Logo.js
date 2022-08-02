import React from 'react'
import { useNavigate } from "react-router-dom";
import { IconLogoBurger } from './Icons'

const Logo = ({ color = "text-color-light" }) => {
    const navigate = useNavigate();

    const handleClick = (e) => {
        e.preventDefault()
        navigate("/")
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
