export const getRoleFromCreators = (creators, desiredRole) => {
    const authors = creators.filter((creator) => {
        return creator.roles.find((role) => role.functionCode === desiredRole);
    })
    return authors;
}

export const removeAllButNames = (name) => {
    const allWordsFromName = name.split(" ");
    const filteredWords = allWordsFromName.filter((word) => {
        return /^[A-Za-z]+$/.test(word);
    })
    return filteredWords.join(" ");
}

// Returns all but the last name.
export const getPersonFirstNames = (person) => {
    const personOnlyNames = removeAllButNames(person.display);
    const personNames = personOnlyNames.split(" ");
    const personLastName = personNames.pop();
    return personNames;
}

export const getPersonLastName = (person) => {
    const personOnlyNames = removeAllButNames(person.display);
    const personNames = personOnlyNames.split(" ");
    return personNames.pop();
}

export default {};
