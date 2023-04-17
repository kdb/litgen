import React, { useEffect } from 'react'
import Input from './Input';

const InputListField = ({ field, index, inputRow, inputRowIndex, isDisabled, isbnImportedData, setState, isAliasMode, handleInputChange }) => {
    let { keyName, label, placeholder, autofillAPIField } = field.field

    useEffect(() => {
        if (isbnImportedData && Object.keys(isbnImportedData).length > 0) {
            setState((prev) => {
                const inputRows = prev.inputrows;
                inputRows[0][keyName] = autofillAPIField(isbnImportedData);
                return {
                    ...prev,
                    ...inputRows,
                }
            })
        }
    }, [isbnImportedData]);

    // This might not be the best solution. The list usually consist of
    // a last-name followed up by a first-name
    if (isAliasMode) {
        if (index !== 1) {
            return
        }
        label = "Alias"
    }


    return (
        <div key={keyName}>
            <Input
                required={field.required}
                disabled={isDisabled}
                id={keyName + '-' + inputRowIndex}
                label={label}
                placeholder={placeholder}
                value={inputRow[keyName]}
                onChange={(e) => handleInputChange(inputRowIndex, keyName, e.target.value)}
                data-testid={'field-' + keyName + '-' + inputRowIndex}
                aria-label={label}
                className={isbnImportedData && inputRow[keyName] ? "input--filled-out" : ""}
            />
        </div>
    )
}

export default InputListField;
