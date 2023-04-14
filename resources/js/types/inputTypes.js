import React, { useState, useEffect } from 'react'
import Input from '../components/Input'
import Checkbox from 'rc-checkbox';
import Toggle from 'react-toggle'
import Select from 'react-select'

import Button, { ButtonIcon } from '../components/Button'
import { IconClose } from '../components/Icons'

import 'rc-checkbox/assets/index.css';
import "react-toggle/style.css" // for ES6 modules

const InputFieldType = (props) => {
    const { onStateUpdate, initialState, section, isbnImportedData } = props
    const { fields } = section
    const [state, setState] = useState(initialState || fields.reduce((acc, element) => {
        acc[element.field.keyName] = '';
        return acc
    }, {}))

    useEffect(() => {
        onStateUpdate(state)
    }, [state, isbnImportedData]);

    return (
        fields.map(element => {
            const { id, name, label, placeholder, keyName, autofillAPIField } = element.field
            useEffect(() => {
                if (isbnImportedData) {
                    setState((prev) => {
                        return {
                            ...prev,
                            [keyName]: autofillAPIField(isbnImportedData)
                        }
                    })
                }
            }, [isbnImportedData]);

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
                        data-testid={`field-${keyName}`}
                    />
                </div>
            )
        })
    )
}


const InputFieldCheckboxType = (props) => {
    const { onStateUpdate, initialState, section } = props
    const { fields, checkboxes } = section
    const { field, required } = fields[0]
    const fieldInputs = fields.reduce((acc, element) => {
        acc[element.field.keyName] = ''
        return acc
    }, {})
    const fieldCheckbox = checkboxes.reduce((acc, element) => {
        acc[element.keyName] = false
        return acc
    }, {})
    const defaultState = { fields: fieldInputs, checkboxes: fieldCheckbox }
    const [state, setState] = useState(initialState || defaultState)
    const handleInputChange = (keyName, value) => {
        let newState = {
            ...state,
            fields: {
                ...fieldInputs,
                [keyName]: value
            }
        }
        setState(newState)
    }
    const handleCheckboxChange = (key) => {
        setState({
            ...state,
            checkboxes: {
                ...fieldCheckbox,
                [key]: !state.checkboxes[key]
            }
        })
    }

    useEffect(() => {
        onStateUpdate(state)
    })

    const { id, name, label, placeholder, keyName } = field
    return (
        <div key={id}>
            <div className="section-input">
                <Input
                    required={required}
                    id={keyName}
                    label={label}
                    disabled={state.checkboxes[checkboxes[0].keyName]}
                    placeholder={placeholder}
                    value={state.fields[keyName]}
                    onChange={(e) => handleInputChange(keyName, e.target.value)}
                    data-testid={`field-${keyName}`}
                />
            </div>
            <div className="section-checkbox" style={{ marginTop: "20px" }}>
                <label key={checkboxes[0].keyName} >
                    <Checkbox
                        checked={state.checkboxes[checkboxes[0].keyName]}
                        key={checkboxes[0].keyName}
                        onChange={() => handleCheckboxChange(checkboxes[0].keyName)}
                        className={'test-' + checkboxes[0].keyName}
                        data-testid={'checkbox-' + checkboxes[0].keyName}
                    />
                    {
                        checkboxes[0].label
                    }
                </label>
            </div>
        </div>
    )
}


const InputListType = (props) => {
    const { onStateUpdate, initialState, section, isbnImportedData } = props;
    const { title, fields, checkboxes } = section;
    const fieldInputs = fields.reduce((acc, element) => {
        acc[element.field.keyName] = ''
        return acc
    }, {});
    const fieldCheckbox = checkboxes.reduce((acc, element) => {
        acc[element.keyName] = false
        return acc
    }, {});
    const defaultState = { inputrows: [{ ...fieldInputs }], checkboxes: fieldCheckbox };
    const [state, setState] = useState(initialState || defaultState);
    const handleInputChange = (inputRowIndex, inputItemIndex, value) => {
        let newState = {
            ...state,
            inputrows: [
                ...state.inputrows
            ]
        }
        newState.inputrows[inputRowIndex][inputItemIndex] = value
        setState(newState)
    };
    const handleCheckboxChange = (key) => {
        setState({
            ...state,
            checkboxes: { ...fieldCheckbox, [key]: !state.checkboxes[key] }
        })
    };
    const handleRemoveInputRow = (inputrowIndex) => {
        setState({
            ...state,
            inputrows: state.inputrows.filter((i, index) => index !== inputrowIndex)
        })
    };
    const handleAddInputRow = () => {
        setState({
            ...state,
            inputrows: [...state.inputrows, fieldInputs]
        })
    };

    useEffect(() => {
        onStateUpdate(state)
    });

    const ALIAS_MODE_ACTIVE = state.checkboxes.hasOwnProperty("FIELD_AUTHOR_ALIAS") && state.checkboxes["FIELD_AUTHOR_ALIAS"];
    const inputDisabled = Object.entries(state.checkboxes).some(([key, value]) => {
        if (key === "FIELD_AUTHOR_ALIAS") { return false }
        return value
    });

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
                                                let { keyName, label, placeholder, autofillAPIField } = field.field

                                                useEffect(() => {
                                                    if (isbnImportedData) {
                                                        setState((prev) => {
                                                            const inputrows = prev.inputrows;
                                                            inputrows[0][keyName] = autofillAPIField(isbnImportedData);
                                                            return {
                                                                ...prev,
                                                                ...inputrows,
                                                            }
                                                        })
                                                    }
                                                }, [isbnImportedData]);

                                                // This might not be the best solution. The list usually consist of
                                                // a last-name followed up by a first-name
                                                if (ALIAS_MODE_ACTIVE) {
                                                    if (index !== 1) {
                                                        return
                                                    }
                                                    label = "Alias"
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
                                                            data-testid={'field-' + keyName + '-' + inputRowIndex}
                                                            aria-label={label}
                                                        />
                                                    </div>
                                                )
                                            })
                                        }
                                    </div>
                                    <div className="list-close">
                                        {
                                            (state.inputrows.length > 1) && <ButtonIcon onClick={() => handleRemoveInputRow(inputRowIndex)} aria-label="Fjern række" > <IconClose /> </ButtonIcon>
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
                            state.checkboxes.hasOwnProperty("FIELD_AUTHOR_ALIAS") &&
                            <label>
                                <Toggle
                                    checked={state.checkboxes["FIELD_AUTHOR_ALIAS"]}
                                    onChange={() => handleCheckboxChange("FIELD_AUTHOR_ALIAS")}
                                    data-testid='checkbox-FIELD_AUTHOR_ALIAS' />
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
                                    data-testid={'checkbox-' + field.keyName}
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
    );
}

const InputToggleType = (props) => {
    const { onStateUpdate, initialState, section } = props
    const { fields } = section
    const defaultState = fields.map(i => i.field.keyName)
        .reduce((acc, i) => { acc[i] = ""; return acc }, { toggleIndex: 0, currentKeyName: fields[0].field.keyName })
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
                    data-testid={'field-' + keyName}
                />
            }
            <label className="section-toggle-btn">
                <Toggle
                    checked={Boolean(state.toggleIndex)}
                    onChange={handleToggle}
                    data-testid={'toggle-' + section.keyName}
                />
                <span>Skift til {fields[Number(!state.toggleIndex)].field.label}</span>
            </label>
        </div>
    )
}

const InputDropdownType = (props) => {
    const { onStateUpdate, initialState, section } = props
    const items = section.fields.items.map(i => ({ value: i, label: i }))
    const defaultValue = items[0]
    const [selectedItem, setItem] = useState(initialState || defaultValue)

    useEffect(() => {
        onStateUpdate(selectedItem)
    })

    return (
        <div className="section-inputdropdown" key={"a"}>
            <Select
                aria-label="Vælger en projekt type"
                options={items}
                onChange={(e) => { setItem(e) }}
                isSearchable={false}
                defaultValue={selectedItem}
                className="react-select-container"
            />
        </div>
    )
}

export const COMPONENT_TYPES = {
    INPUT_FIELD: InputFieldType,
    INPUT_FIELD_CHECKBOX: InputFieldCheckboxType,
    INPUT_LIST: InputListType,
    INPUT_TOGGLE_FIELD: InputToggleType,
    INPUT_DROPDOWN: InputDropdownType
}
