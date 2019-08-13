import React from 'react'

const Button = ({children, ...props}) => {
    return <button {...props}>
        {children}
    </button>
}

export const ButtonUnstyled = ({children, ...props}) => {
    return <button className="btn-unstyled">
        {children}
    </button>
}

export default Button