import React, { useEffect, useState } from "react";
import Button from "./Button";
import { HelpButton } from '../components/HelpButton'
import { useLocation } from "react-router-dom";
import { useQuery } from '@apollo/client/react';
import { apiMaterialTypeNameUrlSlugs } from "../fbi-api/types";
import { GET_MANIFESTATIONS_BY_ISBN } from "../fbi-api/helper";
import { Loading } from "./Loading";
import { filterManifestationsByIsbn, findManifestationByIsbn } from "../util/helper";

function ImportUsingIsbn({ setIsbnImportedData, isbnImportedData, citationType }) {
    const currentLocation = useLocation();
    const [isbn, setIsbn] = useState("");
    const [skipQuery, setSkipQuery] = useState(true);
    const [zeroResults, setZeroResults] = useState(false);
    const queryVariables = {
        q: {
            all: isbn
        },
        offset: 0,
        limit: 100
    };
    const { data, loading, error } = useQuery(GET_MANIFESTATIONS_BY_ISBN, { variables: queryVariables, skip: skipQuery, errorPolicy: "all" });
    const handleSubmit = () => {
        if (loading) {
            return;
        }
        // Only track behavior if we have agreement from the user.
        // Otherwise the wts object doesn't exist and we never trigger skipQuery.
        if (window.wts) {
            wts?.push(['send', 'click',
                {
                    customClickParameter: { 10: `SPA Event : ISBN data import (${isbn})` }
                }
            ]);
        }
        setSkipQuery(false);
    };
    const handleKeyUp = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleSubmit();
        }
    };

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

    useEffect(() => {
        // Redirect to the correct citation url if we're not already there.
        // There is a possibility that a 10-digit ISBN the user specified matches multiple
        // materials (e.g. is a part of a different 13-digit ISBN number) - filter API response
        const filteredResponse = filterManifestationsByIsbn(data, isbn);
        const matchingManifestation = findManifestationByIsbn(filteredResponse, isbn);
        const matchingMaterialType = matchingManifestation?.materialTypes
            .find((type) => type.materialTypeSpecific.code === citationType.apiMaterialTypeName);
        const notMatchingMaterialType = matchingManifestation?.materialTypes
            .find((type) => type.materialTypeSpecific.code !== citationType.apiMaterialTypeName);
        // Redirect
        if (notMatchingMaterialType
            && !currentLocation.pathname.includes(`/opret/${apiMaterialTypeNameUrlSlugs[notMatchingMaterialType?.materialTypeSpecific.code]}`)
            && apiMaterialTypeNameUrlSlugs[notMatchingMaterialType?.materialTypeSpecific.code]) {
            const redirectUrl = new URL(window.location.href);
            redirectUrl.pathname = `/opret/${apiMaterialTypeNameUrlSlugs[notMatchingMaterialType?.materialTypeSpecific.code]}`;
            redirectUrl.search = `?ISBN=${isbn}`;
            setSkipQuery(true);
            window.location.replace(redirectUrl);
            return;
        };

        if (data && matchingManifestation && !matchingMaterialType) {
            setSkipQuery(true);
            setZeroResults(true);
            setIsbnImportedData(null);
            return;
        }
        if (data && matchingManifestation) {
            setIsbnImportedData(matchingManifestation);
            setZeroResults(false);
            setSkipQuery(true);
            return;
        }
        if ((data && !data.search.works.length) || (data && !matchingManifestation)) {
            setSkipQuery(true);
            setZeroResults(true);
            return;
        }
    }, [data]);

    useEffect(() => {
        if (error && (error.length || Object.keys(error).length)) {
            setIsbnImportedData(null);
            setSkipQuery(true);
        }
    }, [error]);

    return (
        <div className="isbn-import">
            <input
                type="text"
                name="isbn-import-input"
                aria-label="ISBN på materialet"
                className={`isbn-import__input ${error ? "warning" : ""}`}
                placeholder="F.eks. 9788741263779"
                value={isbn}
                onChange={(e) => { setIsbn(e.target.value) }}
                onKeyUp={() => { handleKeyUp(event) }}
            />
            <Button
                className={`isbn-import__submit ${loading ? "btn--disabled" : ""}`}
                onClick={() => { handleSubmit() }}
                onKeyUp={() => { handleKeyUp(event) }}
            >
                {loading && <Loading type="button" color="#ffffff" />}
                {!loading && "Hent oplysninger"}
            </Button>
            {error || (data && !data.search.works.length) || zeroResults && (
                <span className="warning-message warning-message--error" role="alert">
                    Vi kan desværre ikke finde oplysninger på materialet. Tjek at du har indtastet korrekt ISBN.
                </span>
            )}
            {(isbnImportedData && !error && !zeroResults) && !(data && !data.search.works.length && !zeroResults) && (
                <span className="warning-message warning-message--success" role="alert">
                    Succes. Vi fandt oplysninger på materialet. Gennemgå felterne og tilføj hvis det er nødvendigt.
                </span>
            )}
            <HelpButton sectionType={"GENERAL"} citationType={"isbnImport"} nonCitation />
        </div >
    );
}

export default ImportUsingIsbn;
