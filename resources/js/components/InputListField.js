import React, { useEffect } from 'react'
import Input from './Input';
import { getRoleFromCreators } from '../util/helper';
import { creatorRoles } from '../fbi-api/types';

const InputListField = ({ field, index, inputRow, inputRowIndex, isDisabled, isbnImportedData, setState, isAliasMode, handleInputChange, state }) => {
    let { keyName, label, placeholder, autofillAPIField } = field.field;

    useEffect(() => {
        if (!(isbnImportedData && Object.keys(isbnImportedData).length > 0)) {
            return;
        }
        setState((prev) => {
            if (!autofillAPIField) {
                return;
            }
            const inputRows = autofillAPIField(isbnImportedData, prev.inputrows);
            const newState = { ...prev };
            newState.inputrows = [...inputRows];
            return newState;
        });
        const isAuthorLastNameField =
            autofillAPIField
            && autofillAPIField(isbnImportedData, state.inputrows)
            && keyName === "FIELD_AUTHOR_LAST_NAME";
        const authors = getRoleFromCreators(isbnImportedData?.creators, creatorRoles.author)
            .concat(getRoleFromCreators(isbnImportedData?.contributors, creatorRoles.author));
        const editors = getRoleFromCreators(isbnImportedData?.creators, creatorRoles.editor)
            .concat(getRoleFromCreators(isbnImportedData?.contributors, creatorRoles.editor));
        // If FIELD_AUTHOR_LAST_NAME was successfully filled out make sure to remove unknown author checkmark.
        if (isAuthorLastNameField && (autofillAPIField && autofillAPIField(isbnImportedData, state.inputrows))
            && (autofillAPIField && autofillAPIField(isbnImportedData, state.inputrows) !== "") && authors.length) {
            setState((prev) => {
                const newState = { ...prev };
                newState.checkboxes["FIELD_AUTHOR_UNKNOWN"] = false;
                newState.checkboxes["FIELD_AUTHOR_EDITOR"] = false;
                return { ...newState }
            });
        }
        // If FIELD_AUTHOR_LAST_NAME wasn't filled out, but there are editors in the data, the work has editor as an author
        if (isAuthorLastNameField && (autofillAPIField && autofillAPIField(isbnImportedData, state.inputrows))
            && (autofillAPIField && autofillAPIField(isbnImportedData, state.inputrows) !== "") && !authors.length && editors.length) {
            setState((prev) => {
                const newState = prev;
                newState.checkboxes["FIELD_AUTHOR_UNKNOWN"] = false;
                newState.checkboxes["FIELD_AUTHOR_EDITOR"] = true;
                return { ...newState }
            });
            return;
        }
        // If FIELD_AUTHOR_LAST_NAME wasn't filled out, the work is anonymous.
        if (isAuthorLastNameField && (autofillAPIField(isbnImportedData, state.inputrows) && autofillAPIField(isbnImportedData, state.inputrows)[0].FIELD_AUTHOR_LAST_NAME === "")) {
            setState((prev) => {
                const newState = prev;
                newState.checkboxes["FIELD_AUTHOR_UNKNOWN"] = true;
                newState.checkboxes["FIELD_AUTHOR_EDITOR"] = false;
                return { ...newState }
            });
            return;
        }
        // For rest of the fields filled out.
        if (autofillAPIField && autofillAPIField(isbnImportedData, state.inputrows) !== "") {
            return;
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
