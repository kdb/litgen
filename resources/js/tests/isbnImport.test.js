import { getInputFieldType } from "./utils";
import mockedResponse from "./mocks/fbi.json";

import { filterManifestationsByIsbn, findManifestationByIsbn } from "../util/helper";

describe("ISBN import fields", () => {
    const isbnBook = "9788775332106";
    const filteredResponseBook = filterManifestationsByIsbn(mockedResponse.data, isbnBook);
    const manifestationBook = findManifestationByIsbn(filteredResponseBook, isbnBook);

    it("Correctly maps FIELD_ORIGINAL_YEAR from FBI API data", () => {
        const inputField = getInputFieldType("FIELD_ORIGINAL_YEAR");
        expect(inputField.autofillAPIField(manifestationBook)).toEqual("1930");
    });

    it("Correctly maps FIELD_SOURCE_TITLE from FBI API data", () => {
        const inputField = getInputFieldType("FIELD_SOURCE_TITLE");
        expect(inputField.autofillAPIField(manifestationBook)).toEqual("Hærværk (Ved Torben Jelsbak): Undertitel");
    });

    it("Correctly maps FIELD_UNDER_TITLE from FBI API data", () => {
        const inputField = getInputFieldType("FIELD_UNDER_TITLE");
        expect(inputField.autofillAPIField(manifestationBook)).toEqual("");
    });

    it("Correctly maps FIELD_AUTHOR_LAST_NAME from FBI API data", () => {
        const inputField = getInputFieldType("FIELD_AUTHOR_LAST_NAME");
        expect(inputField.autofillAPIField(manifestationBook, [{ "FIELD_AUTHOR_LAST_NAME": "" }])[0]["FIELD_AUTHOR_LAST_NAME"]).toEqual("Kristensen");
    });

    it("Correctly maps FIELD_AUTHOR_FIRST_NAME from FBI API data", () => {
        const inputField = getInputFieldType("FIELD_AUTHOR_FIRST_NAME");
        expect(inputField.autofillAPIField(manifestationBook, [{ "FIELD_AUTHOR_FIRST_NAME": "" }])[0]["FIELD_AUTHOR_FIRST_NAME"]).toEqual("T");
    });

    it("Correctly maps FIELD_EDITOR_LAST_NAME from FBI API data", () => {
        const inputField = getInputFieldType("FIELD_EDITOR_LAST_NAME");
        expect(inputField.autofillAPIField(manifestationBook, [{ "FIELD_EDITOR_LAST_NAME": "" }])[0]["FIELD_EDITOR_LAST_NAME"]).toEqual("Kristensen");
    });

    it("Correctly maps FIELD_EDITOR_FIRST_NAME from FBI API data", () => {
        const inputField = getInputFieldType("FIELD_EDITOR_FIRST_NAME");
        expect(inputField.autofillAPIField(manifestationBook, [{ "FIELD_EDITOR_FIRST_NAME": "" }])[0]["FIELD_EDITOR_FIRST_NAME"]).toEqual("T");
    });

    it("Correctly maps FIELD_PUBLICATION_EDITION from FBI API data", () => {
        const inputField = getInputFieldType("FIELD_PUBLICATION_EDITION");
        expect(inputField.autofillAPIField(manifestationBook)).toEqual("1");
    });

    it("Correctly maps FIELD_PUBLICATION_YEAR_RELEASE from FBI API data", () => {
        const inputField = getInputFieldType("FIELD_PUBLICATION_YEAR_RELEASE");
        expect(inputField.autofillAPIField(manifestationBook)).toEqual("2013");
    });

    it("Correctly maps FIELD_ORIGINAL_YEAR from FBI API data", () => {
        const inputField = getInputFieldType("FIELD_ORIGINAL_YEAR");
        expect(inputField.autofillAPIField(manifestationBook)).toEqual("1930");
    });

    it("Correctly maps FIELD_PUBLISHER_NAME from FBI API data", () => {
        const inputField = getInputFieldType("FIELD_PUBLISHER_NAME");
        expect(inputField.autofillAPIField(manifestationBook)).toEqual("Det Danske Sprog- og Litteraturselskab, Gyldendal");
    });

    const isbnEBook = "9788740054521";
    const filteredResponseEBook = filterManifestationsByIsbn(mockedResponse.data, isbnEBook);
    const manifestationEBook = findManifestationByIsbn(filteredResponseEBook, isbnEBook);

    it("Correctly maps FIELD_URL_OR_DB from FBI API data", () => {
        const inputField = getInputFieldType("FIELD_URL_OR_DB");
        expect(inputField.autofillAPIField(manifestationEBook)).toEqual("https://ereolen.dk/ting/object/870970-basis:46282728");
    });
});
