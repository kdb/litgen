import React, { useEffect } from 'react'
import Input from './Input';

const InputListField = ({ field, index, inputRow, inputRowIndex, isDisabled, isbnImportedData, setState, isAliasMode, handleInputChange, checkboxes }) => {
    let { keyName, label, placeholder, autofillAPIField } = field.field;

    useEffect(() => {
        if (!(isbnImportedData && Object.keys(isbnImportedData).length > 0)) {
            return;
        }
        setState((prev) => {
            if (!autofillAPIField) {
                return;
            }
            const inputRows = prev.inputrows;
            inputRows[0][keyName] = autofillAPIField(isbnImportedData);
            return {
                ...prev,
                ...inputRows,
            }
        });
        // The FIELD_AUTHOR_LAST_NAME If this field was successfully filled out make .
        if (autofillAPIField && autofillAPIField(isbnImportedData) && keyName === "FIELD_AUTHOR_LAST_NAME") {
            setState((prev) => {
                const newState = prev;
                newState.checkboxes["FIELD_AUTHOR_UNKNOWN"] = false;
                return { ...newState }
            });
        }
        // perfect if everything was filled out.
        if (autofillAPIField && autofillAPIField(isbnImportedData) !== "") {
            return;
        }
        // If it wasn't filled out and is author last name, the work is anonymous.
        if (keyName === "FIELD_AUTHOR_LAST_NAME") {
            setState((prev) => {
                const newState = prev;
                newState.checkboxes["FIELD_AUTHOR_UNKNOWN"] = true;
                return { ...newState }
            });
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
