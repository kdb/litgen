import React, { useState, useEffect } from 'react'
import Input from '../components/Input'
import Checkbox from 'rc-checkbox';

import Button, { ButtonIcon } from '../components/Button'
import { IconClose } from '../components/Icons'
import 'rc-checkbox/assets/index.css';

export const InputFieldType = (props) => {
    console.log(props);
    
    const { onStateUpdate, initialCitationState, section } = props
    const { fields } = section
    const initialState = fields.reduce((acc, element) => {
        acc[element.keyName] = ''
        return acc
    }, {})

    // Populating inital state
    // if (initialCitationState) {
    //     Object.entries(initialCitationState).forEach(([key, value]) => {
    //         if (initialState.hasOwnProperty(key) && value) {
    //             initialState[key] = value

    //         }
    //     })
    // }

    

    const [state, setState] = useState(initialState)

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
    const { onStateUpdate, initialCitationState, section } = props
    const { title, fields, checkboxes } = section
    
    const fieldInputs = fields.reduce((acc, element) => {        
        acc[element.field.keyName] = ''
        return acc
    }, {})
    const fieldCheckbox = checkboxes.reduce((acc, element) => {
        acc[element.keyName] = false
        return acc
    }, {})

    const initialState = {
        inputrows: [fieldInputs],
        checkboxes: fieldCheckbox
    }

    // // Populating inital state
    // if (initialCitationState && initialCitationState[section.keyName]) {
    //     Object.entries(initialCitationState[section.keyName]).forEach(([key, value]) => {
    //         if (initialState.hasOwnProperty(key)) {
    //             initialState[key] = value
    //         }
    //     })
    // }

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
        onStateUpdate({[section.keyName]: {
            ...state,
            inputrows: inputrowsClean
        }})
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
                                            Object.entries(inputrow).map(([inputkey, inputvalue], inputItemIndex) => {
                                                return (
                                                    <div key={inputItemIndex}>
                                                            <Input
                                                            id={"aa"}
                                                            label={fields[inputItemIndex].field.label}
                                                            placeholder={fields[inputItemIndex].field.placeholder}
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
                <div className="section-add-inputrow">
                    <Button outline onClick={handleAddInputRow}>Tilføj {title}</Button>
                </div>
            </div>
            <div className="section-checkbox">
                {
                    Object.entries(state.checkboxes).map(([key, value], checkboxIndex) => (
                        <label key={key} htmlFor="">
                            <Checkbox
                                defaultChecked
                                key={key}
                                onChange={() => handleCheckboxChange(key)}
                            />
                            {
                                checkboxes[checkboxIndex].label
                            }
                        </label>
                    ))
                }
            </div>
        </div>
    )
}
