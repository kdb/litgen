import React from 'react'

export const Button = ({ children, className = '', outline, ...props }) => {
    return (
        <button className={`btn ${outline ? 'btn-outline' : ''} ${className}`} {...props}>
            {children}
        </button>
    )
}

export const ButtonIcon = ({ children, ...props }) => {
    return (
        <button {...props}>
            {children}
        </button>
    )
}
export default Button
