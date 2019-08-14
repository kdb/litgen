import React, { useState, useEffect } from 'react'
import Input from '../components/Input'

export const InputFieldType = ({ onStateUpdate, inputObject }) => {
    const { fields, meta } = inputObject
    const initialState = fields.reduce((acc, element) => {
        acc[element.keyName] = ''
        return acc
    }, {})
    const [state, setState] = useState(initialState)

    useEffect(() => {
        onStateUpdate(state)
    })

    return (
            fields.map(element => {
                const { id, title, label, placeholder, keyName } = element
                return (
                    <div className="element-input-container" key={id}>
                        <h3>{title}</h3>
                        <Input
                            id={id}
                            label={label}
                            placeholder={placeholder}
                            value={state[id]}
                            onChange={e =>
                                setState({
                                    ...state,
                                    [keyName]: e.target.value
                                })
                            }
                        />
                    </div>
                )
            })
    )
}
