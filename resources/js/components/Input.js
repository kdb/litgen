import React, { useState } from "react";
import uuidv4 from "uuid/v4";

const getLabel = (label, required) => {
    return label 
        ? <span className={required ? 'input-required' : ''}>{label} </span>
        : <span>&nbsp;</span> 
}

const Input = ({ id, label, required, placeholder = '', onChange, className, value, ...props }) => {
    const [beenTouched, setTouched] = useState(false)
    const uId = uuidv4()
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
            {<label htmlFor={uId}>{ getLabel(label, required) }</label>}
            <input
                id={uId}
                placeholder={placeholder ? `F.eks. ${placeholder}` : null}
                type='text'
                name='name'
                aria-label={label || null}
                onChange={(e) => {
                    setTouched(true)
                    onChange(e)
                }}
                autocapitalize="none"
                className={className + ` ${getWarningState()}`}
                value={value}
                required={required} 
                {...props}
            />
        </>
    )
}

export default Input
