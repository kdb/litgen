import React, { useState, useEffect } from 'react'
import Input from '../components/Input'
import Checkbox from 'rc-checkbox';
import Toggle from 'react-toggle'

import Button, { ButtonIcon } from '../components/Button'
import { IconClose } from '../components/Icons'
import 'rc-checkbox/assets/index.css';
import "react-toggle/style.css" // for ES6 modules

const InputFieldType = (props) => {
    const { onStateUpdate, initialState, section } = props
    const { fields } = section

    const [state, setState] = useState(initialState || fields.reduce((acc, element) => {
        acc[element.field.keyName] = '';
        return acc
    }, {}))

    useEffect(() => {
        onStateUpdate(state)
    })

    return (
        fields.map(element => {
            const { id, name, label, placeholder, keyName } = element.field
            return (
                <div className="section-inputfieldtype" key={id}>
                    <Input
                        required={element.required}
                        id={keyName}
                        label={label}
                        placeholder={placeholder}
                        value={state[keyName]}
                        onChange={e => {
                            setState({
                                ...state,
                                [keyName]: e.target.value
                            })
                        }}
                        className={`test-${keyName}`}
                    />
                </div>
            )
        })
    )
}

const InputListType = (props) => {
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


    const [state, setState] = useState({inputrows: [JSON.parse(JSON.stringify(fieldInputs))], checkboxes: fieldCheckbox, ...initialState})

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
            checkboxes: {...fieldCheckbox, [key]: !state.checkboxes[key]}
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
        onStateUpdate(state)
    })

    const ALIAS_MODE_ACTIVE = state.checkboxes.hasOwnProperty("FIELD_AUTHOR_ALIAS") && state.checkboxes["FIELD_AUTHOR_ALIAS"]
    const inputDisabled = Object.entries(state.checkboxes).some(([key, value]) => {
        if (key === "FIELD_AUTHOR_ALIAS") { return false }
        return value
    })

    return (
        <div className="section-inputlisttype">
            <div className="section-inputs">
                <div>
                    {
                        state.inputrows.map((inputrow, inputRowIndex) => {
                            return (
                                <div className="list-row-container" key={inputRowIndex}>
                                    <div className={`list-inputs ${ALIAS_MODE_ACTIVE ? 'list-alias-active' : ''}`}>
                                        {
                                            fields.map((field, index) => {
                                                let { keyName, label, placeholder } = field.field

                                                // This might not be the best solution. The list usually consist of
                                                // a last-name followed up by a first-name
                                                if (ALIAS_MODE_ACTIVE) {
                                                    if (index !== 1) {
                                                        return
                                                    }
                                                    label = "Navn"
                                                }

                                                return (
                                                    <div key={keyName}>
                                                        <Input
                                                            required={field.required}
                                                            disabled={inputDisabled}
                                                            id={keyName + '-' + inputRowIndex}
                                                            label={label}
                                                            placeholder={placeholder}
                                                            value={inputrow[keyName]}
                                                            onChange={(e) => handleInputChange(inputRowIndex, keyName, e.target.value)}
                                                            className={'test-' + keyName + '-' + inputRowIndex}
                                                        />
                                                    </div>
                                                )
                                            })
                                        }
                                    </div>
                                    <div className="list-close">
                                        {
                                            (state.inputrows.length > 1) && <ButtonIcon onClick={() => handleRemoveInputRow(inputRowIndex)} > <IconClose/> </ButtonIcon>
                                        }
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
                <div className="section-add-inputrow">
                    <div>
                        {
                            state.checkboxes.hasOwnProperty("FIELD_AUTHOR_ALIAS") && <label>
                                <Toggle
                                    checked={state.checkboxes["FIELD_AUTHOR_ALIAS"]}
                                    onChange={() => handleCheckboxChange("FIELD_AUTHOR_ALIAS")} />
                                <span>Alias</span>
                            </label>
                        }
                    </div>
                    <Button outline onClick={handleAddInputRow}>Tilføj {title}</Button>
                </div>
            </div>
            <div className="section-checkbox">
                {
                    checkboxes.map(field => {
                        if (field.fieldType === "toggle") {
                            return
                        }

                        return (
                            <label key={field.keyName} >
                                <Checkbox
                                    checked={state.checkboxes[field.keyName]}
                                    key={field.keyName}
                                    onChange={() => handleCheckboxChange(field.keyName)}
                                    className={'test-' + field.keyName}
                                />
                                {
                                    field.label
                                }
                            </label>
                        )
                    })
                }
            </div>
        </div>
    )
}

const InputToggleType = (props) => {
    const { onStateUpdate, initialState, section } = props
    const { fields } = section
    const defaultState = fields.map(i => i.field.keyName)
        .reduce((acc, i) => { acc[i] = ""; return acc }, {toggleIndex: 0, currentKeyName: fields[0].field.keyName })
    const [state, setState] = useState(initialState || defaultState)

    const handleToggle = () => {
        const nextToggleIndex = Number(!state.toggleIndex)
        setState({
            ...state,
            toggleIndex: nextToggleIndex,
            currentKeyName: fields[nextToggleIndex].field.keyName
        })
    }

    useEffect(() => {
        onStateUpdate(state)
    })

    const selectedField = fields[state.toggleIndex]
    const { id, name, label, placeholder, keyName } = selectedField.field

    return (
        <div className="section-inputtoggletype" key={id}>
            {
                <Input
                    required={selectedField.required}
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
                    className={'test-' + keyName}
                />
            }
            <label className="section-toggle-btn">
                <Toggle
                    checked={Boolean(state.toggleIndex)}
                    onChange={handleToggle} />
                <span>Skift til { fields[Number(!state.toggleIndex)].field.label  }</span>
            </label>
        </div>
    )
}

const InputDropdownType = (props) => {
    const { onStateUpdate, initialState, section } = props
    const { fields } = section
    // const defaultState = fields.map(i => i.field.keyName)
    //     .reduce((acc, i) => { acc[i] = ""; return acc }, {toggleIndex: 0, currentKeyName: fields[0].field.keyName })
    // const [state, setState] = useState(initialState || defaultState)

    // const handleToggle = () => {
    //     const nextToggleIndex = Number(!state.toggleIndex)
    //     setState({
    //         ...state,
    //         toggleIndex: nextToggleIndex,
    //         currentKeyName: fields[nextToggleIndex].field.keyName
    //     })
    // }

    // useEffect(() => {
    //     onStateUpdate(state)
    // })

    // const selectedField = fields[state.toggleIndex]
    // const { id, name, label, placeholder, keyName } = selectedField.field

    return (
            <div className="section-inputdropdown" key={id}>
                "hello"
            </div>
    )
}

export const COMPONENT_TYPES = {
    INPUT_FIELD: InputFieldType,
    INPUT_LIST: InputListType,
    INPUT_TOGGLE_FIELD: InputToggleType,
    INPUT_DROPDOWN: InputDropdownType
}
