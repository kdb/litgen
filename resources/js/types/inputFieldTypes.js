import uuidv4 from 'uuid/v4'


const FIELD_ORIGINAL_YEAR = {
    id: uuidv4(),
    keyName: "FIELD_ORIGINAL_YEAR",
    fieldType: "input",
    name: null,
    label: "Original år",
    placeholder: "2006"
}

const FIELD_PUBLICATION_DATE = {
    id: uuidv4(),
    keyName: "FIELD_PUBLICATION_DATE",
    fieldType: "input",
    name: "Publiceringsdato",
    label: null,
    placeholder: null
}

const FIELD_PUBLICATION_YEAR = {
    id: uuidv4(),
    keyName: "FIELD_PUBLICATION_YEAR",
    fieldType: "input",
    name: null,
    label: "Udgivelsesår",
    placeholder: "eks. 2005"
}

const FIELD_PUBLICATION_EDITION = {
    id: uuidv4(),
    keyName: "FIELD_PUBLICATION_EDITION",
    fieldType: "input",
    name: null,
    label: "Udgave",
    placeholder: "eks. 1. udgave"
}

const FIELD_PUBLICATION_SERIE = {
    id: uuidv4(),
    keyName: "FIELD_PUBLICATION_SERIE",
    fieldType: "input",
    name: null,
    label: "Bind nr",
    placeholder: "eks. 1"
}

const FIELD_PUBLISHER_NAME = {
    id: uuidv4(),
    keyName: "FIELD_PUBLISHER_NAME",
    fieldType: "input",
    name: "Forlag",
    label: "Navn",
    placeholder: "eks. Dansklærerforenings Forlag"
}

const FIELD_PUBLISHER_COUNTRY = {
    id: uuidv4(),
    keyName: "FIELD_PUBLISHER_COUNTRY",
    fieldType: "input",
    name: null,
    label: "Land",
    placeholder: "eks. Danmark"
}

const FIELD_PUBLISHER_CITY = {
    id: uuidv4(),
    keyName: "FIELD_PUBLISHER_CITY",
    fieldType: "input",
    name: null,
    label: "By",
    placeholder: "eks. Frederiksberg"
}

const FIELD_PAGENR_FROM = {
    id: uuidv4(),
    keyName: "FIELD_PAGENR_FROM",
    fieldType: "input",
    name: null,
    label: "Sidetal fra",
    placeholder: ""
}

const FIELD_PAGENR_TO = {
    id: uuidv4(),
    keyName: "FIELD_PAGENR_TO",
    fieldType: "input",
    name: null,
    label: "Sidetal til",
    placeholder: null
}

const FIELD_SOURCE_TITLE = {
    id: uuidv4(),
    keyName: "FIELD_SOURCE_TITLE",
    fieldType: "input",
    name: null,
    label: "Titel",
    placeholder: "eks. Faglige forbindelser i dansk"
}

const FIELD_UNDER_TITLE = {
    id: uuidv4(),
    keyName: "FIELD_UNDER_TITLE",
    fieldType: "input",
    name: null,
    label: "Undertitel",
    placeholder: "eks. Faglige forbindelser i dansk"
}

const FIELD_PART_TITLE = {
    id: uuidv4(),
    keyName: "FIELD_PART_TITLE",
    fieldType: "input",
    name: null,
    label: "Titel på del",
    placeholder: "eks. Faglige forbindelser i dansk"
}

const FIELD_DOI = {
    id: uuidv4(),
    keyName: "FIELD_DOI",
    fieldType: "input",
    name: null,
    label: "DOI-nummer",
    placeholder: "MANGLER"
}

const FIELD_URL_OR_DB = {
    id: uuidv4(),
    keyName: "FIELD_URL_OR_DB",
    fieldType: "input",
    name: null,
    label: "URL eller databasenavn",
    placeholder: "MANGLER"
}

const FIELD_EDUCATION_AND_INSTITUTION_CITY = {
    id: uuidv4(),
    keyName: "FIELD_EDUCATION_AND_INSTITUTION_CITY",
    fieldType: "input",
    name: null,
    label: "By",
    placeholder: "MANGLER"
}

const FIELD_EDUCATION_AND_INSTITUTION_COUNTRY = {
    id: uuidv4(),
    keyName: "FIELD_EDUCATION_AND_INSTITUTION_COUNTRY",
    fieldType: "input",
    name: null,
    label: "Land",
    placeholder: "MANGLER"
}

const FIELD_EDUCATION_AND_INSTITUTION_NAME = {
    id: uuidv4(),
    keyName: "FIELD_EDUCATION_AND_INSTITUTION_NAME",
    fieldType: "input",
    name: null,
    label: "Navn",
    placeholder: "MANGLER"
}

const FIELD_ADDTIONAL_ANNOTATIONS = {
    id: uuidv4(),
    keyName: "FIELD_ADDTIONAL_ANNOTATIONS",
    fieldType: "input",
    name: "Uddybende oplysninger",
    label: null,
    placeholder: "MANGLER"
}


//--------------------------------------------------------------

const FIELD_EDITOR_FIRST_NAME = {
    id: uuidv4(),
    keyName: "FIELD_EDITOR_FIRST_NAME",
    fieldType: "input",
    name: "Fornavnsinitial",
    label: "Fornavnsinitial",
    placeholder: "eks. Bennike"
}

const FIELD_EDITOR_LAST_NAME = {
    id: uuidv4(),
    keyName: "FIELD_EDITOR_LAST_NAME",
    fieldType: "input",
    name: "Efternavn",
    label: "Efternavn",
    placeholder: "eks. Solveig"
}

const FIELD_AUTHOR_FIRST_NAME = {
    id: uuidv4(),
    keyName: "FIELD_AUTHOR_FIRST_NAME",
    fieldType: "input",
    name: "Fornavnsinitial",
    label: "Fornavnsinitial",
    placeholder: "eks. Solveig"
}

const FIELD_AUTHOR_LAST_NAME = {
    id: uuidv4(),
    keyName: "FIELD_AUTHOR_LAST_NAME",
    fieldType: "input",
    name: "Efternavn",
    label: "Efternavn",
    placeholder: "eks. Bennike"
}

const FIELD_AUTHOR_ALIAS = {
    id: uuidv4(),
    keyName: "FIELD_AUTHOR_ALIAS",
    fieldType: "toggle",
    name: null,
    label: "Alias",
    placeholder: null
}

const FIELD_AUTHOR_UNKNOWN = {
    id: uuidv4(),
    keyName: "FIELD_AUTHOR_UNKNOWN",
    fieldType: "checkbox",
    name: null,
    label: "Ukendt forfatter",
    placeholder: null
}

const FIELD_AUTHOR_UNKNOWN_PART = {
    id: uuidv4(),
    keyName: "FIELD_AUTHOR_UNKNOWN_PART",
    fieldType: "checkbox",
    name: null,
    label: "Ukendt forfatter til del",
    placeholder: null
}

const FIELD_AUTHOR_ANONYMOUS = {
    id: uuidv4(),
    keyName: "FIELD_AUTHOR_ANONYMOUS",
    fieldType: "checkbox",
    name: null,
    label: "Anonym forfatter",
    placeholder: null
}

const FIELD_AUTHOR_ANONYMOUS_PART = {
    id: uuidv4(),
    keyName: "FIELD_AUTHOR_ANONYMOUS_PART",
    fieldType: "checkbox",
    name: null,
    label: "Anonym forfatter til del",
    placeholder: null
}

const FIELD_AUTHOR_EDITOR = {
    id: uuidv4(),
    keyName: "FIELD_AUTHOR_EDITOR",
    fieldType: "checkbox",
    name: null,
    label: "Kun redaktør",
    placeholder: null
}

export const INPUT_FIELD_TYPES = {
    FIELD_ORIGINAL_YEAR,
    FIELD_PUBLICATION_DATE,
    FIELD_PUBLICATION_YEAR,
    FIELD_PUBLICATION_EDITION,
    FIELD_PUBLICATION_SERIE,
    FIELD_PUBLISHER_NAME,
    FIELD_PUBLISHER_COUNTRY,
    FIELD_PUBLISHER_CITY,
    FIELD_PAGENR_FROM,
    FIELD_PAGENR_TO,
    FIELD_SOURCE_TITLE,
    FIELD_UNDER_TITLE,
    FIELD_PART_TITLE,
    FIELD_DOI,
    FIELD_URL_OR_DB,
    FIELD_EDUCATION_AND_INSTITUTION_CITY,
    FIELD_EDUCATION_AND_INSTITUTION_NAME,
    FIELD_EDUCATION_AND_INSTITUTION_COUNTRY,
    FIELD_ADDTIONAL_ANNOTATIONS,
    FIELD_AUTHOR_FIRST_NAME,
    FIELD_AUTHOR_LAST_NAME,
    FIELD_AUTHOR_ALIAS,
    FIELD_AUTHOR_UNKNOWN,
    FIELD_AUTHOR_UNKNOWN_PART,
    FIELD_AUTHOR_ANONYMOUS,
    FIELD_AUTHOR_ANONYMOUS_PART,
    FIELD_AUTHOR_EDITOR,
    FIELD_EDITOR_FIRST_NAME,
    FIELD_EDITOR_LAST_NAME
}