import React from 'react'

const getLabel = (label, required) => {
    return label 
        ? <span className={required ? 'input-required' : ''}>{label} </span>
        : <span>&nbsp;</span> 
}

const Input = ({ id, label, required, placeholder = '', ...props }) => {
    return (
        <>
            {<label htmlFor={id}>{ getLabel(label, required) }</label>}
            <input
                placeholder={placeholder ? `F.eks. ${placeholder}` : null}
                type='text'
                id={id}
                name='name'
                aria-label={label || null}
                {...props}
            />
        </>
    )
}

export default Input
