export const getRoleFromCreators = (creators, desiredRole) => {
    const ofDesiredRole = creators?.filter((creator) => {
        return creator?.roles?.find((role) => role.functionCode === desiredRole);
    })
    return ofDesiredRole;
}

export const removeAllButNames = (name) => {
    if (!name || name === "") {
        return "";
    };
    const allWordsFromName = name.split(" ");
    const filteredWords = allWordsFromName.filter((word) => {
        // We exclude words based on characters, instead of whitelisting based on specific
        // character inclusion, because there are too many valid characters (æ, å, ', ñ, ...).
        return !/[()0-9]/.test(word);
    });
    return filteredWords.join(" ");
}

// Returns all but the last name in an array.
export const getPersonFirstNames = (person) => {
    if (person?.firstName && person?.lastName) {
        return person.firstName.split(" ");
    }
    const personOnlyNames = removeAllButNames(person?.display);
    const personNames = personOnlyNames.split(" ");
    const personLastName = personNames.pop();
    return personNames;
}

export const getPersonLastNames = (person) => {
    if (person?.lastName && person?.firstName) {
        return person.lastName;
    }
    const personOnlyNames = removeAllButNames(person?.display);
    const personNames = personOnlyNames.split(" ");
    return personNames.pop();
}

export const filterManifestationsByIsbn = (data, isbn) => {
    return data?.search.works.find((work) => {
        return work.manifestations.all.find((manifestation) => {
            return manifestation.identifiers.find((manifestationIdentifier) => {
                return Number(manifestationIdentifier.value.replace(/\D/g, "")) === Number(isbn.replace(/\D/g, ""));
            })
        })
    });
};

export const findManifestationByIsbn = (data, isbn) => {
    return data?.manifestations.all.find((manifestation) => {
        return manifestation.identifiers.find((manifestationIdentifier) => {
            return Number(manifestationIdentifier.value.replace(/\D/g, "")) === Number(isbn.replace(/\D/g, ""));
        })
    });
};

export default {};
