import React, { useState, useEffect } from 'react'
import Input from '../components/Input'
import Checkbox from 'rc-checkbox';

import Button, { ButtonIcon } from '../components/Button'
import { IconClose } from '../components/Icons'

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
                    <div className="element-inputfieldtype" key={id}>
                        <h3>{title}</h3>
                        <Input
                            id={id}
                            label={label}
                            placeholder={placeholder}
                            value={state[id]}
                            onChange={e => setState({
                                ...state,
                                [keyName]: e.target.value
                            })}
                        />
                    </div>
                )
            })
    )
}

export const InputListType = ({ onStateUpdate, inputObject }) => {
    const { fields, meta } = inputObject
    const fieldInputs = fields.inputs.reduce((acc, element) => {
        acc[element.keyName] = ''
        return acc
    }, {})
    const fieldCheckbox = fields.checkboxes.reduce((acc, element) => {
        acc[element.keyName] = false
        return acc
    }, {})

    const initialState = {
        inputrows: [fieldInputs],
        checkboxes: fieldCheckbox
    }

    const [state, setState] = useState(initialState)
    
    const handleInputChange = (key) => {
        console.log(key);
    }

    const handleCheckboxChange = (key) => {
        setState({
            ...state,
            checkboxes: {...state.checkboxes, [key]: !state.checkboxes.key}
        })
    }
    
    useEffect(() => {
        onStateUpdate({[meta.keyName]: state})
    })

    console.log(state.inputrows);
    // state.inputrows[inputindex][inputkey]
    return (
        <div className="element-inputlisttype">
            <div>
                {
                    state.inputrows.map((inputrow, inputRowIndex) => {
                        return (
                            <div className="list-row-container">
                                <div className="list-inputs">
                                    {
                                        Object.entries(inputrow).map(([inputkey, inputvalue], inputItemIndex) => {
                                            return (
                                                <div>
                                                        <Input
                                                        id={"aa"}
                                                        label={fields.inputs[inputItemIndex].label}
                                                        placeholder={fields.inputs[inputItemIndex].placeholder}
                                                        value={inputvalue}
                                                        onChange={() => handleInputChange()}
                                                    />
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                                <div className="list-close">
                                    <ButtonIcon> <IconClose /> </ButtonIcon>
                                </div>
                            </div>
                        )
                    })
                }
                <Button outline>Tilføj {meta.title}</Button>
            </div>
            <div>
                {
                    Object.entries(state.checkboxes).map(([key, value]) => (
                        <Checkbox key={key} onChange={() => handleCheckboxChange(key)} />
                    ))
                }
            </div>
        </div>
    )
}