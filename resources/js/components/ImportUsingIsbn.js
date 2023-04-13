import React, { useState } from "react";
import Button from "./Button";
import fakeResponse from "../data/fakeData.json"

function ImportUsingIsbn({ setIsbnImportedData }) {
    const [isbn, setIsbn] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [failedToFetch, setFailedToFetch] = useState(false);
    const handleSubmit = (identifier) => {
        if (isLoading) {
            return;
        }
        submitForm(identifier);
    }
    const submitForm = async (identifier) => {
        setIsLoading(true);
        await new Promise(() => setTimeout(() => {
            // Choose the manifestation that fully matches specified ISBN identifier.
            // There is a possibility that a 10-digit ISBN the user specified matches
            // multiple materials (e.g. is a part of a different 13-digit ISBN number).
            const filteredResponse = fakeResponse.data.search.works.find((work) => {
                return work.manifestations.all.find((manifestation) => {
                    return manifestation.identifiers.find((manifestationIdentifier) => {
                        return manifestationIdentifier.value === identifier;
                    })
                })
            });
            if (filteredResponse) {
                const matchingManifestation = filteredResponse.manifestations.all.find((manifestation) => {
                    return manifestation.identifiers.find((manifestationIdentifier) => {
                        return manifestationIdentifier.value === identifier;
                    })
                })
                setIsbnImportedData(matchingManifestation);
                setFailedToFetch(false)
                setIsLoading(false);
            } else {
                setIsLoading(false)
                setFailedToFetch(true)
            }
        }, 1000));
    }

    return (
        <>
            <div className="isbn-import">
                <input
                    type="text"
                    name="isbn-import-input"
                    className={`isbn-import__input ${failedToFetch ? "warning" : ""}`}
                    placeholder="F.eks. 9788741263779"
                    value={isbn}
                    onChange={(e) => { setIsbn(e.target.value) }}
                />
                <Button
                    className={`isbn-import__submit ${isLoading ? "btn--disabled" : ""}`}
                    onClick={() => { handleSubmit(isbn) }}
                >
                    {!isLoading ? "Udfyld med ISBN" : "Loading"}
                </Button>
            </div >
            {failedToFetch && (
                <span className="warning-message">Vi kunne desværre ikke finde værket. Dobble tjek dit ISBN # og prøv igen. </span>
            )}
        </>
    );
}

export default ImportUsingIsbn;
