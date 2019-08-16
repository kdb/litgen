import React from 'react'

const Input = ({ id, label, placeholder = '', ...props }) => {
    return (
        <>
            {<label htmlFor={id}>{label || <span>&nbsp;</span>}</label>}
            <input
                placeholder={placeholder}
                type='text'
                id={id}
                name='name'
                {...props}
            />
        </>
    )
}

export default Input
