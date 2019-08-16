import React, { useState, useEffect } from 'react'
import Input from '../components/Input'
import Checkbox from 'rc-checkbox';

import Button, { ButtonIcon } from '../components/Button'
import { IconClose } from '../components/Icons'
import 'rc-checkbox/assets/index.css';

export const InputFieldType = ({ onStateUpdate, inputObject, initialBibliographyState }) => {
    const { fields, meta } = inputObject
    const initialState = fields.reduce((acc, element) => {
        acc[element.keyName] = ''
        return acc
    }, {})

    // Populating inital state
    if (initialBibliographyState) {
        Object.entries(initialBibliographyState).forEach(([key, value]) => {
            if (initialState.hasOwnProperty(key) && value) {
                initialState[key] = value
                
            }
        })
    }
   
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

export const InputListType = ({ onStateUpdate, inputObject, initialBibliographyState }) => {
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

    // Populating inital state
    if (initialBibliographyState && initialBibliographyState[meta.keyName]) {
        Object.entries(initialBibliographyState[meta.keyName]).forEach(([key, value]) => {
            if (initialState.hasOwnProperty(key)) {
                initialState[key] = value
            }
        })
    }

    const [state, setState] = useState(initialState)
    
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
            checkboxes: {...state.checkboxes, [key]: !state.checkboxes.key}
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
        // Striping all inputrows which doesn't have any values
        const inputrowsClean = state.inputrows.filter(row => Object.values(row).some(field => field))
        onStateUpdate({[meta.keyName]: {
            ...state,
            inputrows: inputrowsClean
        }})
    })

    return (
        <div className="element-inputlisttype">
            <h3>{meta.title}</h3>
            <div className="element-inputs">
                <div>
                    {
                        state.inputrows.map((inputrow, inputRowIndex) => {
                            return (
                                <div className="list-row-container" key={inputRowIndex}>
                                    <div className="list-inputs">
                                        {
                                            Object.entries(inputrow).map(([inputkey, inputvalue], inputItemIndex) => {
                                                return (
                                                    <div key={inputItemIndex}>
                                                            <Input
                                                            id={"aa"}
                                                            label={fields.inputs[inputItemIndex].label}
                                                            placeholder={fields.inputs[inputItemIndex].placeholder}
                                                            value={inputvalue}
                                                            onChange={(e) => handleInputChange(inputRowIndex, inputkey, e.target.value)}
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
                <div className="element-add-inputrow">
                    <Button outline onClick={handleAddInputRow}>Tilføj {meta.title}</Button>
                </div>
            </div>
            <div className="element-checkbox">
                {
                    Object.entries(state.checkboxes).map(([key, value], checkboxIndex) => (
                        <label key={key} htmlFor="">
                            <Checkbox 
                                defaultChecked
                                key={key} 
                                onChange={() => handleCheckboxChange(key)}
                            />
                            {
                                fields.checkboxes[checkboxIndex].label
                            }
                        </label>
                    ))
                }
            </div>
        </div>
    )
}