import React, { useState, useEffect } from 'react'
import Input from '../components/Input'
import Checkbox from 'rc-checkbox';

import Button, { ButtonIcon } from '../components/Button'
import { IconClose } from '../components/Icons'
import 'rc-checkbox/assets/index.css';

export const InputFieldType = (props) => {
    const { onStateUpdate, initialState, section } = props
    const { fields } = section

    const [state, setState] = useState(initialState || {})

    useEffect(() => {
        onStateUpdate(state)
    })

    return (
        fields.map(element => {
            const { id, name, label, placeholder, keyName } = element.field
            return (
                <div className="section-inputfieldtype" key={id}>
                    <h3>{name}</h3>
                    <Input
                        id={id}
                        label={label}
                        placeholder={placeholder}
                        value={state[keyName]}
                        onChange={e => {
                            setState({
                                ...state,
                                [keyName]: e.target.value
                            })
                        }}
                    />
                </div>
            )
        })
    )
}

export const InputListType = (props) => {
    const { onStateUpdate, initialState, section } = props
    const { title, fields, checkboxes } = section

    const fieldInputs = fields.reduce((acc, element) => {
        acc[element.field.keyName] = ''
        return acc
    }, {})
    const fieldCheckbox = checkboxes.reduce((acc, element) => {
        acc[element.keyName] = false
        return acc
    }, {})

    const [state, setState] = useState({inputrows: [fieldInputs], checkboxes: [], ...initialState})

    const handleInputChange = (inputRowIndex, inputItemIndex, value) => {
        let newState = {
            ...state,
            inputrows: [
                ...state.inputrows
            ]
        }
        newState.inputrows[inputRowIndex][inputItemIndex] = value

        setState(newState)
    }

    const handleCheckboxChange = (key) => {
        setState({
            ...state,
            checkboxes: {...state.checkboxes, [key]: !state.checkboxes[key]}
        })
    }

    const handleRemoveInputRow = (inputrowIndex) => {
        setState({
            ...state,
            inputrows: state.inputrows.filter((i, index) => index !== inputrowIndex)
        })
    }

    const handleAddInputRow = () => {
        setState({
            ...state,
            inputrows: [...state.inputrows, fieldInputs]
        })
    }

    useEffect(() => {
        // Strip all inputrows which doesn't have any values.
        const inputrowsClean = state.inputrows.filter(row => Object.values(row).some(field => field))
        onStateUpdate(state)
    })

    return (
        <div className="section-inputlisttype">
            <h3>{title}</h3>
            <div className="section-inputs">
                <div>
                    {
                        state.inputrows.map((inputrow, inputRowIndex) => {
                            return (
                                <div className="list-row-container" key={inputRowIndex}>
                                    <div className="list-inputs">
                                        {
                                            fields.map((field, index) => {
                                                return (
                                                    <div key={field.field.keyName}>
                                                        <Input
                                                            id={field.field.keyName}
                                                            label={field.field.label}
                                                            placeholder={field.field.placeholder}
                                                            value={inputrow[field.field.keyName]}
                                                            onChange={(e) => handleInputChange(inputRowIndex, field.field.keyName, e.target.value)}
                                                        />
                                                    </div>
                                                )
                                            })
                                        }
                                    </div>
                                    <div className="list-close">
                                        {
                                            <ButtonIcon> <IconClose onClick={() => handleRemoveInputRow(inputRowIndex)} /> </ButtonIcon>
                                        }
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
                <div className="section-add-inputrow">
                    <Button outline onClick={handleAddInputRow}>Tilføj {title}</Button>
                </div>
            </div>
            <div className="section-checkbox">
                {
                    checkboxes.map(field => (
                        <label key={field.keyName} >
                            <Checkbox
                                checked={state.checkboxes[field.keyName]}
                                key={field.keyName}
                                onChange={() => handleCheckboxChange(field.keyName)}
                            />
                            {
                                field.label
                            }
                        </label>
                    ))
                }
            </div>
        </div>
    )
}
