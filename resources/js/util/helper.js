export const getRoleFromCreators = (creators, desiredRole) => {
    const authors = creators.filter((creator) => {
        return creator.roles.find((role) => role.functionCode === desiredRole);
    })
    return authors;
}

export const getPersonFirstName = (person) => {
    return person.display.split(" ").shift();
}

// Returns all but the last name.
export const getPersonFirstNames = (person) => {
    const personNames = person.display.split(" ");
    const personLastName = personNames.pop();
    return personNames;
}

export const getPersonLastName = (person) => {
    const personNames = person.display.split(" ");
    return personNames.pop();
}

// Returns all but the first name.
export const getPersonLastNames = (person) => {
    const personNames = person.display.split(" ");
    const personFirstName = personNames.shift();
    return personNames;
}

export default {};
