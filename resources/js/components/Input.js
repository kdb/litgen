import React, { useState } from 'react'

const getLabel = (label, required) => {
    return label 
        ? <span className={required ? 'input-required' : ''}>{label} </span>
        : <span>&nbsp;</span> 
}

const Input = ({ id, label, required, placeholder = '', onChange, className, value, ...props }) => {
    const [beenTouched, setTouched] = useState(false)
    
    function getWarningState () {
        if (!required) {
            return ""
        }

        if (Boolean(value)) {
            return "validated"
        }

        if (beenTouched) {
            return Boolean(value) ? "validated" : "warning" 
        }
        return ""
    }

    return (
        <>
            {<label htmlFor={id}>{ getLabel(label, required) }</label>}
            <input
                placeholder={placeholder ? `F.eks. ${placeholder}` : null}
                type='text'
                name='name'
                aria-label={label || null}
                onChange={(e) => {
                    setTouched(true)
                    onChange(e)
                }}
                className={className + ` ${getWarningState()}`}
                value={value}
                required={required} 
                {...props}
            />
        </>
    )
}

export default Input
