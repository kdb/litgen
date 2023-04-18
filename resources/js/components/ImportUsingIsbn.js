import React, { useEffect, useState } from "react";
import Button from "./Button";
import fakeResponse from "../data/fakeData.json";
import { HelpButton } from '../components/HelpButton'
import { useLocation } from "react-router-dom";
import { apiMaterialTypeNameUrlSlugs } from "../util/FBI/types";


function ImportUsingIsbn({ setIsbnImportedData, isbnImportedData, citationType }) {
    const currentLocation = useLocation();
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
                const materialType = matchingManifestation?.materialTypes
                    .find((type) => type.specific !== citationType.apiMaterialTypeName);
                // We want to redirect to the correct citation url if we're not already there.
                if (materialType
                    && !currentLocation.pathname !== `/opret/${apiMaterialTypeNameUrlSlugs[materialType?.specific]}`) {
                    const redirectUrl = new URL(window.location.href);
                    redirectUrl.pathname = `/opret/${apiMaterialTypeNameUrlSlugs[materialType.specific]}`;
                    redirectUrl.search = `?ISBN=${isbn}`;
                    window.location.replace(redirectUrl);
                    return;
                }

                setIsbnImportedData(matchingManifestation);
                setFailedToFetch(false);
                setIsLoading(false);
            } else {
                setIsLoading(false)
                setFailedToFetch(true)
            }
        }, 1000));
    }

    useEffect(() => {
        if (!currentLocation?.search) {
            return;
        }
        const searchParams = new URLSearchParams(currentLocation.search);
        if (!searchParams.get("ISBN")) {
            return;
        }
        setIsbn(searchParams.get("ISBN"));
        handleSubmit(searchParams.get("ISBN"));
    }, [currentLocation?.search]);

    return (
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
            {failedToFetch && (
                <span className="warning-message warning-message--error" role="alert">
                    Vi kunne desværre ikke finde værket. Dobble tjek ISBN og prøv igen.
                </span>
            )}
            {isbnImportedData && !failedToFetch && (
                <span className="warning-message warning-message--success" role="alert">
                    Success! Gerne tjekke om markeret felter ser korrekt ud.
                </span>
            )}
            <HelpButton sectionType={"GENERAL"} citationType={"isbnImport"} nonCitation />
        </div >
    );
}

export default ImportUsingIsbn;
