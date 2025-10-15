import { v4 as uuidv4 } from 'uuid';
import { getRoleFromCreators, getPersonFirstNames, getPersonLastNames } from '../util/helper';
import { creatorRoles } from '../fbi-api/types';

const FIELD_ORIGINAL_YEAR = {
    id: uuidv4(),
    keyName: "FIELD_ORIGINAL_YEAR",
    fieldType: "input",
    name: null,
    label: "Originalår",
    placeholder: "2006",
    autofillAPIField: (isbnImportedData) => {
        return isbnImportedData?.dateFirstEdition?.display ||
            isbnImportedData?.workYear?.year || "";
    }
}

const FIELD_DAY = {
    id: uuidv4(),
    keyName: "FIELD_DAY",
    fieldType: "input",
    name: null,
    label: "Dag",
    placeholder: "2"
}

const FIELD_MONTH = {
    id: uuidv4(),
    keyName: "FIELD_MONTH",
    fieldType: "input",
    name: null,
    label: "Måned",
    placeholder: "september"
}

const FIELD_YEAR = {
    id: uuidv4(),
    keyName: "FIELD_YEAR",
    fieldType: "input",
    name: null,
    label: "År",
    placeholder: "1990"
}

const FIELD_PUBLICATION_YEAR_RELEASE = {
    id: uuidv4(),
    keyName: "FIELD_PUBLICATION_YEAR_RELEASE",
    fieldType: "input",
    name: null,
    label: "Udgivelsesår",
    placeholder: "1990",
    autofillAPIField: (isbnImportedData) => {
        return isbnImportedData?.edition.publicationYear.display || "";
    }
}

const FIELD_PUBLICATION_EDITION = {
    id: uuidv4(),
    keyName: "FIELD_PUBLICATION_EDITION",
    fieldType: "input",
    name: null,
    label: "Udgave",
    placeholder: "3",
    autofillAPIField: (isbnImportedData) => {
        const editionFullText = isbnImportedData?.edition.edition;
        if (!editionFullText) {
            return "";
        }
        const editionInDigits = editionFullText.replace(/\D/g, "");
        return editionInDigits || "";
    }
}

const FIELD_PUBLICATION_SERIE = {
    id: uuidv4(),
    keyName: "FIELD_PUBLICATION_SERIE",
    fieldType: "input",
    name: null,
    label: "Bindnummer",
    placeholder: "1",
    autofillAPIField: (isbnImportedData) => {
        // TODO: Add the return if this field is ever added to the FBI API data spec.
        // https://fbi-api.dbc.dk/schema
        return "";
    }
}

const FIELD_PUBLISHER_NAME = {
    id: uuidv4(),
    keyName: "FIELD_PUBLISHER_NAME",
    fieldType: "input",
    name: "Forlag",
    label: "Navn",
    placeholder: "Dansklærerforeningens Forlag",
    autofillAPIField: (isbnImportedData) => {
        return isbnImportedData?.publisher.join(", ");
    }
}

const FIELD_PUBLISHER_COUNTRY = {
    id: uuidv4(),
    keyName: "FIELD_PUBLISHER_COUNTRY",
    fieldType: "input",
    name: null,
    label: "Land",
    placeholder: "Danmark"
}

const FIELD_PUBLISHER_CITY = {
    id: uuidv4(),
    keyName: "FIELD_PUBLISHER_CITY",
    fieldType: "input",
    name: null,
    label: "By",
    placeholder: "Frederiksberg"
}

const FIELD_PAGENR_FROM = {
    id: uuidv4(),
    keyName: "FIELD_PAGENR_FROM",
    fieldType: "input",
    name: null,
    label: "Fra side",
    placeholder: "2"
}

const FIELD_PAGENR_TO = {
    id: uuidv4(),
    keyName: "FIELD_PAGENR_TO",
    fieldType: "input",
    name: null,
    label: "Til side",
    placeholder: "8"
}

const FIELD_SOURCE_TITLE = {
    id: uuidv4(),
    keyName: "FIELD_SOURCE_TITLE",
    fieldType: "input",
    name: null,
    label: "Titel",
    placeholder: "Faglige forbindelser i dansk",
    autofillAPIField: (isbnImportedData) => {
        const title = isbnImportedData?.titles.full[0];
        let finalTitle = null;
        if (title && title.includes(":")) {
            const dividedTitle = title.replace(" : ", ":").replace(": ", ":").split(":");
            dividedTitle[1] = dividedTitle[1].charAt(0).toUpperCase() + dividedTitle[1].slice(1);
            finalTitle = dividedTitle.join(": ")
        }
        return finalTitle || title || "";
    }
}

const FIELD_SERIE_TITLE = {
    id: uuidv4(),
    keyName: "FIELD_SERIE_TITLE",
    fieldType: "input",
    name: null,
    label: "Serietitel",
    placeholder: "Venner"
}

const FIELD_UNDER_TITLE = {
    id: uuidv4(),
    keyName: "FIELD_UNDER_TITLE",
    fieldType: "input",
    name: null,
    label: "Undertitel",
    placeholder: "Fra den ny verden",
    autofillAPIField: (isbnImportedData) => {
        return "";
    }
}

const FIELD_PART_TITLE = {
    id: uuidv4(),
    keyName: "FIELD_PART_TITLE",
    fieldType: "input",
    name: null,
    label: "Titel på del",
    placeholder: "Lungerne"
}

const FIELD_JOURNAL_TITLE = {
    id: uuidv4(),
    keyName: "FIELD_JOURNAL_TITLE",
    fieldType: "input",
    name: null,
    label: "Titel på tidsskrift",
    placeholder: "Iform"
}


const FIELD_ARTICLE_TITLE = {
    id: uuidv4(),
    keyName: "FIELD_ARTICLE_TITLE",
    fieldType: "input",
    name: null,
    label: "Titel på artikel",
    placeholder: "Borgerne flytter ud af storbyerne"
}

const FIELD_EPISODE_TITLE = {
    id: uuidv4(),
    keyName: "FIELD_EPISODE_TITLE",
    fieldType: "input",
    name: null,
    placeholder: "The passenger",
    label: "Titel på episode",
}

const FIELD_DOI = {
    id: uuidv4(),
    keyName: "FIELD_DOI",
    fieldType: "input",
    name: null,
    label: "DOI-nummer",
    placeholder: "https://doi.org/10.1037/a0040251"
}

const FIELD_URL_OR_DB = {
    id: uuidv4(),
    keyName: "FIELD_URL_OR_DB",
    fieldType: "input",
    name: null,
    label: "URL eller databasenavn",
    placeholder: "https://www.dr.dk",
    autofillAPIField: (isbnImportedData) => {
        const link = isbnImportedData?.access.find((singleAccess) => singleAccess.url);
        return link?.url || "";
    }
}

const FIELD_EDUCATION_AND_INSTITUTION_CITY = {
    id: uuidv4(),
    keyName: "FIELD_EDUCATION_AND_INSTITUTION_CITY",
    fieldType: "input",
    name: null,
    label: "By",
    placeholder: "Aarhus"
}

const FIELD_EDUCATION_AND_INSTITUTION_COUNTRY = {
    id: uuidv4(),
    keyName: "FIELD_EDUCATION_AND_INSTITUTION_COUNTRY",
    fieldType: "input",
    name: null,
    label: "Land",
    placeholder: "Danmark"
}

const FIELD_EDUCATION_AND_INSTITUTION_NAME = {
    id: uuidv4(),
    keyName: "FIELD_EDUCATION_AND_INSTITUTION_NAME",
    fieldType: "input",
    name: null,
    label: "Navn",
    placeholder: "Aarhus Universitet"
}

const FIELD_ADDITIONAL_ANNOTATIONS = {
    id: uuidv4(),
    keyName: "FIELD_ADDITIONAL_ANNOTATIONS",
    fieldType: "input",
    name: null,
    label: "Uddybende oplysninger",
    placeholder: null
}

const FIELD_NAME_SECTION_OR_APPENDIX = {
    id: uuidv4(),
    keyName: "FIELD_NAME_SECTION_OR_APPENDIX",
    fieldType: "input",
    name: null,
    label: "Navn på sektion / tillæg",
    placeholder: "Weekend"
}

const FIELD_NAME_NEWSPAPER = {
    id: uuidv4(),
    keyName: "FIELD_NAME_NEWSPAPER",
    fieldType: "input",
    name: null,
    label: "Navn på avis",
    placeholder: "Politiken"
}

const FIELD_NAME_PODCAST = {
    id: uuidv4(),
    keyName: "FIELD_NAME_PODCAST",
    fieldType: "input",
    name: null,
    label: "Navn på podcast",
    placeholder: "Fitness M/K"
}


//-------------------------------------------------------------- AUTHOR RELATED

const FIELD_EDITOR_FIRST_NAME = {
    id: uuidv4(),
    keyName: "FIELD_EDITOR_FIRST_NAME",
    fieldType: "input",
    name: "Fornavnsinitial",
    label: "Fornavnsinitial",
    placeholder: "B, B. P eller H.-C",
    autofillAPIField: (isbnImportedData, currentState) => {
        const allContributors = [].concat(isbnImportedData?.contributors, isbnImportedData?.creators);
        const editors = getRoleFromCreators(allContributors, creatorRoles.editor);
        const authors = getRoleFromCreators(allContributors, creatorRoles.author);
        if (!editors || !editors.length) {
            return currentState;
        }
        return editors.map((editor, index) => {
            return { // If this row already exist, use it, else make a new row.
                ...{ ...currentState[index] } || { ...currentState[currentState.length - 1] } || {},
                FIELD_EDITOR_FIRST_NAME: getPersonFirstNames(editor).map((name) => name.charAt(0)).join(". ")
            };
        });
    }
}

const FIELD_EDITOR_LAST_NAME = {
    id: uuidv4(),
    keyName: "FIELD_EDITOR_LAST_NAME",
    fieldType: "input",
    name: "Efternavn",
    label: "Efternavn",
    placeholder: "Schultz Jørgensen eller Larsen-Ledet",
    autofillAPIField: (isbnImportedData, currentState) => {
        const allContributors = [].concat(isbnImportedData?.contributors, isbnImportedData?.creators);
        const editors = getRoleFromCreators(allContributors, creatorRoles.editor);
        const authors = getRoleFromCreators(allContributors, creatorRoles.author);
        if (!editors || !editors.length) {
            return currentState;
        }
        return editors.map((editor, index) => {
            return { // If this row already exist, use it, else make a new row.
                ...{ ...currentState[index] } || { ...currentState[currentState.length - 1] } || {},
                FIELD_EDITOR_LAST_NAME: getPersonLastNames(editor)
            };
        });
    }
}

const FIELD_AUTHOR_FIRST_NAME = {
    id: uuidv4(),
    keyName: "FIELD_AUTHOR_FIRST_NAME",
    fieldType: "input",
    name: "Fornavnsinitial",
    label: "Fornavnsinitial",
    placeholder: "B, B. P eller H.-C",
    autofillAPIField: (isbnImportedData, currentState) => {
        const allContributors = [].concat(isbnImportedData?.contributors, isbnImportedData?.creators);
        const editors = getRoleFromCreators(allContributors, creatorRoles.editor);
        const authors = getRoleFromCreators(allContributors, creatorRoles.author);
        if (!authors || !authors.length) {
            return [{
                ...{ ...currentState[0] },
                FIELD_AUTHOR_FIRST_NAME: ""
            }];
        }
        return authors.map((author, index) => {
            return { // If this row already exist, use it, else make a new row.
                ...{ ...currentState[index] } || { ...currentState[currentState.length - 1] } || {},
                FIELD_AUTHOR_FIRST_NAME: getPersonFirstNames(author).map((name) => name.charAt(0)).join(". ")
            };
        });
    }
};

const FIELD_AUTHOR_LAST_NAME = {
    id: uuidv4(),
    keyName: "FIELD_AUTHOR_LAST_NAME",
    fieldType: "input",
    name: "Efternavn",
    label: "Efternavn",
    placeholder: "Schultz Jørgensen eller Larsen-Ledet",
    autofillAPIField: (isbnImportedData, currentState) => {
        const allContributors = [].concat(isbnImportedData?.contributors, isbnImportedData?.creators);
        const editors = getRoleFromCreators(allContributors, creatorRoles.editor);
        const authors = getRoleFromCreators(allContributors, creatorRoles.author);
        if (!authors || !authors.length) {
            return [{
                ...{ ...currentState[0] },
                FIELD_AUTHOR_LAST_NAME: ""
            }];
        }
        return authors.map((author, index) => {
            return { // If this row already exist, use it, else make a new row.
                ...{ ...currentState[index] } || { ...currentState[currentState.length - 1] } || {},
                FIELD_AUTHOR_LAST_NAME: getPersonLastNames(author)
            };
        });
    }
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

const FIELD_ARTIST_UNKNOWN = {
    id: uuidv4(),
    keyName: "FIELD_ARTIST_UNKNOWN",
    fieldType: "checkbox",
    name: null,
    label: "Ukendt kunster",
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
    label: "Ingen forfatter, kun redaktør",
    placeholder: null
}

const FIELD_AUTHOR_AND_PUBLISHER = {
    id: uuidv4(),
    keyName: "FIELD_AUTHOR_AND_PUBLISHER",
    fieldType: "checkbox",
    name: "Navn",
    label: "Forfatter & Forlag / Udgiver identisk",
    placeholder: null
}

//-------------------------------------------------------------- PLAYS

const FIELD_MOVIE_PRODUCTION_NAME = {
    id: uuidv4(),
    keyName: "FIELD_MOVIE_PRODUCTION_NAME",
    fieldType: "input",
    name: null,
    label: "Navn",
    placeholder: "Nimbus Film"
}

const FIELD_MOVIE_PRODUCTION_CITY = {
    id: uuidv4(),
    keyName: "FIELD_MOVIE_PRODUCTION_CITY",
    fieldType: "input",
    name: null,
    label: "By",
    placeholder: "Los Angeles"
}

const FIELD_MOVIE_PRODUCTION_COUNTRY = {
    id: uuidv4(),
    keyName: "FIELD_MOVIE_PRODUCTION_COUNTRY",
    fieldType: "input",
    name: null,
    label: "Land",
    placeholder: "United States"
}

const FIELD_MOVIE_INSTRUCTOR_IS_PRODUCER = {
    id: uuidv4(),
    keyName: "FIELD_MOVIE_INSTRUCTOR_IS_PRODUCER",
    fieldType: "checkbox",
    name: null,
    label: "Instruktør er også manuskriptforfatter",
    placeholder: null
}

const FIELD_MOVIE_INSTRUCTOR_UNKNOWN = {
    id: uuidv4(),
    keyName: "FIELD_MOVIE_INSTRUCTOR_UNKNOWN",
    fieldType: "checkbox",
    name: null,
    label: "Instruktør ukendt, kun producer kendt",
    placeholder: null
}

//-------------------------------------------------------------- AUDIO


const FIELD_MUSIC_COMPOSER_UKNOWN = {
    id: uuidv4(),
    keyName: "FIELD_MUSIC_COMPOSER_UKNOWN",
    fieldType: "checkbox",
    name: null,
    label: "Ukendt komponist",
    placeholder: null
}

const FIELD_MUSIC_RECORD_NAME = {
    id: uuidv4(),
    keyName: "FIELD_MUSIC_RECORD_NAME",
    fieldType: "input",
    name: null,
    label: "Navn",
    placeholder: "Virgin"
}

const FIELD_MUSIC_RECORD_CITY = {
    id: uuidv4(),
    keyName: "FIELD_MUSIC_RECORD_CITY",
    fieldType: "input",
    name: null,
    label: "By",
    placeholder: "Los Angeles"
}

const FIELD_MUSIC_RECORD_COUNTRY = {
    id: uuidv4(),
    keyName: "FIELD_MUSIC_RECORD_COUNTRY",
    fieldType: "input",
    name: null,
    label: "Land",
    placeholder: "United States"
}

const FIELD_MUSIC_SONG_TITLE = {
    id: uuidv4(),
    keyName: "FIELD_MUSIC_SONG_TITLE",
    fieldType: "input",
    name: null,
    label: "Sangtitel",
    placeholder: "Nothing compares to you"
}

const FIELD_MUSIC_TITLE_OF_ALBUM = {
    id: uuidv4(),
    keyName: "FIELD_MUSIC_TITLE_OF_ALBUM",
    fieldType: "input",
    name: null,
    label: "Titel på album",
    placeholder: "I Do Not Want What I Haven't Got"
}

const FIELD_MUSIC_YEAR_COPYRIGHT = {
    id: uuidv4(),
    keyName: "FIELD_MUSIC_YEAR_COPYRIGHT",
    fieldType: "input",
    name: null,
    label: "År for copyright",
    placeholder: "2002"
}

const FIELD_MUSIC_YEAR_RECORDING = {
    id: uuidv4(),
    keyName: "FIELD_MUSIC_YEAR_RECORDING",
    fieldType: "input",
    name: null,
    label: "År for indspilning",
    placeholder: "2001"
}

const FIELD_PODCAST_ONLY_PRODUCER = {
    id: uuidv4(),
    keyName: "FIELD_PODCAST_ONLY_PRODUCER",
    fieldType: "checkbox",
    name: null,
    label: "Ingen vært, kun producer",
    placeholder: null
}

//-------------------------------------------------------------- TEXT & NODE


const FIELD_DESCRIBE_FORMAT = {
    id: uuidv4(),
    keyName: "FIELD_DESCRIBE_FORMAT",
    fieldType: "input",
    name: null,
    label: "Beskriv andet format",
    placeholder: "Brochure eller Tale"
}

const FIELD_REVIEW = {
    id: uuidv4(),
    keyName: "FIELD_REVIEW",
    fieldType: "input",
    name: null,
    label: "Om anmeldelse",
    placeholder: "Anmeldelse af bogen The social life of information af J.S. Brown & P. Duguid"
}


const FIELD_INTERVIEW = {
    id: uuidv4(),
    keyName: "FIELD_INTERVIEW",
    fieldType: "input",
    name: null,
    label: "Om interview",
    placeholder: null
}

//-------------------------------------------------------------- VISUAL


const FIELD_TYPE_OF_ART = {
    id: uuidv4(),
    keyName: "FIELD_TYPE_OF_ART",
    fieldType: "input",
    name: null,
    label: "Type af kunstværk",
    placeholder: "Bronzeskulptur"
}

const FIELD_TYPE_OF_RECORDINGS = {
    id: uuidv4(),
    keyName: "FIELD_TYPE_OF_RECORDINGS",
    fieldType: "input",
    name: null,
    placeholder: "Video eller Audio",
    label: "Type af online optagelse",
}

const FIELD_COUNTRY = {
    id: uuidv4(),
    keyName: "FIELD_COUNTRY",
    fieldType: "input",
    name: null,
    label: "Land",
    placeholder: "Danmark"
}

const FIELD_CITY = {
    id: uuidv4(),
    keyName: "FIELD_CITY",
    fieldType: "input",
    name: null,
    label: "By",
    placeholder: "Frederiksberg"
}

const FIELD_LOCATION = {
    id: uuidv4(),
    keyName: "FIELD_LOCATION",
    fieldType: "input",
    name: null,
    label: "Sted",
    placeholder: "Superkilen"
}

const FIELD_NAME = {
    id: uuidv4(),
    keyName: "FIELD_NAME",
    fieldType: "input",
    name: null,
    label: "Navn",
    placeholder: null
}

const FIELD_PRODUCTION_YEAR = {
    id: uuidv4(),
    keyName: "FIELD_PRODUCTION_YEAR",
    fieldType: "input",
    name: null,
    label: "Produktionsår",
    placeholder: "2001"
}

const FIELD_ART_VISITED = {
    id: uuidv4(),
    keyName: "FIELD_ART_VISITED",
    fieldType: "input",
    name: null,
    label: "Hvor er kunstværket set?",
    placeholder: "MANGLER"
}

const FIELD_THESIS_ITEMS = {
    id: uuidv4(),
    keyName: "FIELD_ART_VISITED",
    fieldType: "dropdown",
    name: null,
    items: ["Bachelorprojekt", "Kandidatspeciale", "Master", "Ph.d.-afhandling"],
    placeholder: "Vælg type af afhandling",
}

const FIELD_NUMBER = {
    id: uuidv4(),
    keyName: "FIELD_NUMBER",
    fieldType: "input",
    name: null,
    label: "Nummer",
    placeholder: "3",
}

const FIELD_YEAR_PERIOD = {
    id: uuidv4(),
    keyName: "FIELD_YEAR_PERIOD",
    fieldType: "input",
    name: null,
    label: "Årgang",
    placeholder: "89",
}

const FIELD_NODETYPE = {
    id: uuidv4(),
    keyName: "FIELD_NODETYPE",
    fieldType: "input",
    name: null,
    placeholder: "Node for cello",
    label: "Nodetype",
}

const FIELD_WORK_NUMBER = {
    id: uuidv4(),
    keyName: "FIELD_WORK_NUMBER",
    fieldType: "input",
    name: null,
    placeholder: "12",
    label: "Nummer på værk",
}

const FIELD_EPISODE_NR = {
    id: uuidv4(),
    keyName: "FIELD_EPISODE_NR",
    fieldType: "input",
    name: null,
    placeholder: "4",
    label: "Episodenummer",
}

const FIELD_SEASON_NR = {
    id: uuidv4(),
    keyName: "FIELD_SEASON_NR",
    fieldType: "input",
    name: null,
    placeholder: "2",
    label: "Sæson",
}

const FIELD_NAME_OF_SITE = {
    id: uuidv4(),
    keyName: "FIELD_NAME_OF_SITE",
    fieldType: "input",
    name: null,
    placeholder: "DR | TV, radio, nyheder og meget mere",
    label: "Navn på site",
}

const FIELD_NAME_OF_PUBLISHER = {
    id: uuidv4(),
    keyName: "FIELD_NAME_OF_PUBLISHER",
    fieldType: "input",
    name: null,
    placeholder: "Gads forlag",
    label: "Navn på forlag",
}

const FIELD_REPORT_NUMBER = {
    id: uuidv4(),
    keyName: "FIELD_REPORT_NUMBER",
    fieldType: "input",
    name: null,
    label: "Rapportnummer",
    placeholder: "NHI Publication Nr. 18-2424",
};

const FIELD_REPORT_TYPE = {
    id: uuidv4(),
    keyName: "FIELD_REPORT_TYPE",
    fieldType: "input",
    name: null,
    label: "Type",
    placeholder: "pressemeddelelse",
};

const FIELD_LAW_NAME = {
    id: uuidv4(),
    keyName: "FIELD_LAW_NAME",
    fieldType: "input",
    name: null,
    label: "Navn",
    placeholder: "Lov om butikstid",
};

const FIELD_LAW_ALIAS = {
    id: uuidv4(),
    keyName: "FIELD_LAW_ALIAS",
    fieldType: "input",
    name: null,
    label: "Kaldenavn / Populærtitel",
    placeholder: "Lukkeloven",
};

const FIELD_LAW_DOCUMENT_TYPE = {
    id: uuidv4(),
    keyName: "FIELD_LAW_DOCUMENT_TYPE",
    fieldType: "dropdown",
    name: "Dokumenttype",
    items: ["Anordning", "Bekendtgørelse", "Betænkning til lovforslag", "Cirkulære",
            "Cirkulærebeskrivelse", "Lov", "Lovbekendtgørelse",
            "Skrivelse", "Vejledning"],
    // Default should be "Lov"
    initialState: 5,
    placeholder: "Vælg en dokumenttype",
}

const FIELD_LAW_DOCUMENT_NUMBER = {
    id: uuidv4(),
    keyName: "FIELD_LAW_DOCUMENT_NUMBER",
    fieldType: "input",
    name: null,
    label: "Dokumentnummer",
    placeholder: "874",
};

const FIELD_LAW_SIGNATURE_DAY = {
    id: uuidv4(),
    keyName: "FIELD_LAW_SIGNATURE_DAY",
    fieldType: "input",
    name: null,
    label: "Dag",
    placeholder: "2",
};

const FIELD_LAW_SIGNATURE_MONTH = {
    id: uuidv4(),
    keyName: "FIELD_LAW_SIGNATURE_MONTH",
    fieldType: "input",
    name: null,
    label: "Måned",
    placeholder: "10",
};

const FIELD_LAW_SIGNATURE_YEAR = {
    id: uuidv4(),
    keyName: "FIELD_LAW_SIGNATURE_YEAR",
    fieldType: "input",
    name: null,
    label: "År",
    placeholder: "2001",
};

const FIELD_LAW_CHAPTER_NUMBER = {
    id: uuidv4(),
    keyName: "FIELD_LAW_CHAPTER_NUMBER",
    fieldType: "input",
    name: null,
    label: "Kapitelnummer",
    placeholder: "2",
};

const FIELD_LAW_PARAGRAPH_NUMBER = {
    id: uuidv4(),
    keyName: "FIELD_LAW_PARAGRAPH_NUMBER",
    fieldType: "input",
    name: null,
    label: "Paragrafnummer",
    placeholder: "1",
};

const FIELD_LAW_PAGE_NUMBER = {
    id: uuidv4(),
    keyName: "FIELD_LAW_PAGE_NUMBER",
    fieldType: "input",
    name: null,
    label: "Side",
    placeholder: "3",
};

const FIELD_LAW_RELEASE_YEAR = {
    id: uuidv4(),
    keyName: "FIELD_LAW_RELEASE_YEAR",
    fieldType: "input",
    name: null,
    label: "Udgivelsesår",
    placeholder: "1939",
};

const FIELD_LAW_URL = {
    id: uuidv4(),
    keyName: "FIELD_LAW_URL",
    fieldType: "input",
    name: null,
    label: "URL",
    placeholder: "https://www.retsinformation.dk/eli/lta/2023/242",
};

const FIELD_LAW_PUBLISHING_MEDIA = {
    id: uuidv4(),
    keyName: "FIELD_LAW_PUBLISHING_MEDIA",
    fieldType: "input",
    name: null,
    label: "Publiceringsmedie",
    placeholder: "Lovtidende",
};

const FIELD_LAW_DEPARTMENT = {
    id: uuidv4(),
    keyName: "FIELD_LAW_DEPARTMENT",
    fieldType: "input",
    name: null,
    label: "Tillæg / Afdeling",
    placeholder: "Tillæg A",
};

//-------------------------------------------------------------- AI

const FIELD_COMPANY_BEHIND_AI_SOLUTION = {
    id: uuidv4(),
    keyName: "FIELD_COMPANY_BEHIND_AI_SOLUTION",
    fieldType: "input",
    name: null,
    label: "Firma bag AI-løsningen",
    placeholder: "OpenAI, Microsoft eller Google",
};

const FIELD_NAME_OF_LANGUAGE_MODEL = {
    id: uuidv4(),
    keyName: "FIELD_NAME_OF_LANGUAGE_MODEL",
    fieldType: "input",
    name: null,
    label: "Navn",
    placeholder: "ChatGPT, Gemini eller Copilot",
};

const FIELD_VERSION = {
    id: uuidv4(),
    keyName: "FIELD_VERSION",
    fieldType: "input",
    name: null,
    label: "Version",
    placeholder: "feb 7 eller 4.2",
};

const FIELD_RELEASE_YEAR = {
    id: uuidv4(),
    keyName: "FIELD_RELEASE_YEAR",
    fieldType: "input",
    name: null,
    label: "Udgivelsesår",
    placeholder: "2023",
};

const FIELD_DESCRIPTION = {
    id: uuidv4(),
    keyName: "FIELD_DESCRIPTION",
    fieldType: "input",
    name: null,
    label: "Beskrivelse",
    placeholder: "Stor sprogmodel",
};

const FIELD_URL = {
    id: uuidv4(),
    keyName: "FIELD_URL",
    fieldType: "input",
    name: null,
    label: "URL",
    placeholder: "https://chatgpt.com",
};



export const INPUT_FIELD_TYPES = {
    FIELD_ADDITIONAL_ANNOTATIONS,
    FIELD_ART_VISITED,
    FIELD_ARTICLE_TITLE,
    FIELD_ARTIST_UNKNOWN,
    FIELD_AUTHOR_ALIAS,
    FIELD_AUTHOR_AND_PUBLISHER,
    FIELD_AUTHOR_ANONYMOUS_PART,
    FIELD_AUTHOR_ANONYMOUS,
    FIELD_AUTHOR_EDITOR,
    FIELD_AUTHOR_FIRST_NAME,
    FIELD_AUTHOR_LAST_NAME,
    FIELD_AUTHOR_UNKNOWN_PART,
    FIELD_AUTHOR_UNKNOWN,
    FIELD_CITY,
    FIELD_COMPANY_BEHIND_AI_SOLUTION,
    FIELD_COUNTRY,
    FIELD_DAY,
    FIELD_DESCRIBE_FORMAT,
    FIELD_DESCRIPTION,
    FIELD_DOI,
    FIELD_EDITOR_FIRST_NAME,
    FIELD_EDITOR_LAST_NAME,
    FIELD_EDUCATION_AND_INSTITUTION_CITY,
    FIELD_EDUCATION_AND_INSTITUTION_COUNTRY,
    FIELD_EDUCATION_AND_INSTITUTION_NAME,
    FIELD_EPISODE_NR,
    FIELD_EPISODE_TITLE,
    FIELD_INTERVIEW,
    FIELD_JOURNAL_TITLE,
    FIELD_LAW_ALIAS,
    FIELD_LAW_CHAPTER_NUMBER,
    FIELD_LAW_DEPARTMENT,
    FIELD_LAW_DOCUMENT_NUMBER,
    FIELD_LAW_DOCUMENT_TYPE,
    FIELD_LAW_NAME,
    FIELD_LAW_PAGE_NUMBER,
    FIELD_LAW_PARAGRAPH_NUMBER,
    FIELD_LAW_PUBLISHING_MEDIA,
    FIELD_LAW_RELEASE_YEAR,
    FIELD_LAW_SIGNATURE_DAY,
    FIELD_LAW_SIGNATURE_MONTH,
    FIELD_LAW_SIGNATURE_YEAR,
    FIELD_LAW_URL,
    FIELD_LOCATION,
    FIELD_MONTH,
    FIELD_MOVIE_INSTRUCTOR_IS_PRODUCER,
    FIELD_MOVIE_INSTRUCTOR_UNKNOWN,
    FIELD_MOVIE_PRODUCTION_CITY,
    FIELD_MOVIE_PRODUCTION_COUNTRY,
    FIELD_MOVIE_PRODUCTION_NAME,
    FIELD_MUSIC_COMPOSER_UKNOWN,
    FIELD_MUSIC_RECORD_CITY,
    FIELD_MUSIC_RECORD_COUNTRY,
    FIELD_MUSIC_RECORD_NAME,
    FIELD_MUSIC_SONG_TITLE,
    FIELD_MUSIC_TITLE_OF_ALBUM,
    FIELD_MUSIC_YEAR_COPYRIGHT,
    FIELD_MUSIC_YEAR_RECORDING,
    FIELD_NAME_NEWSPAPER,
    FIELD_NAME_OF_LANGUAGE_MODEL,
    FIELD_NAME_OF_PUBLISHER,
    FIELD_NAME_OF_SITE,
    FIELD_NAME_PODCAST,
    FIELD_NAME_SECTION_OR_APPENDIX,
    FIELD_NAME,
    FIELD_NODETYPE,
    FIELD_NUMBER,
    FIELD_ORIGINAL_YEAR,
    FIELD_PAGENR_FROM,
    FIELD_PAGENR_TO,
    FIELD_PART_TITLE,
    FIELD_PODCAST_ONLY_PRODUCER,
    FIELD_PRODUCTION_YEAR,
    FIELD_PUBLICATION_EDITION,
    FIELD_PUBLICATION_SERIE,
    FIELD_PUBLICATION_YEAR_RELEASE,
    FIELD_PUBLISHER_CITY,
    FIELD_PUBLISHER_COUNTRY,
    FIELD_PUBLISHER_NAME,
    FIELD_RELEASE_YEAR,
    FIELD_REPORT_NUMBER,
    FIELD_REPORT_TYPE,
    FIELD_REVIEW,
    FIELD_SEASON_NR,
    FIELD_SERIE_TITLE,
    FIELD_SOURCE_TITLE,
    FIELD_THESIS_ITEMS,
    FIELD_TYPE_OF_ART,
    FIELD_TYPE_OF_RECORDINGS,
    FIELD_UNDER_TITLE,
    FIELD_URL,
    FIELD_URL_OR_DB,
    FIELD_VERSION,
    FIELD_WORK_NUMBER,
    FIELD_YEAR_PERIOD,
    FIELD_YEAR,
}
