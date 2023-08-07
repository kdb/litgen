import React, { useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import Select from "react-select";
import ImportUsingIsbn from "../components/ImportUsingIsbn";

function createOptionItem(item, index) {
    return {
        value: index,
        label: item.materialTitle,
        type: item.type,
        urlSlug: item.urlSlug
    };
}

function sortByLabel(a, b) {
    if (a.label < b.label) {
        return -1;
    }
    if (a.label > b.label) {
        return 1;
    }
    return 0;
}

const Banner = ({
    citationType,
    materialType,
    navigate,
    bibliography,
    isbnImportedData,
    setIsbnImportedData,
    fbiToken
}) => {
    const options = materialType.map(createOptionItem).sort(sortByLabel);
    const { type, id } = useParams();
    const paramSlugType = type;
    const paramSlugId = id;

    const startValue = paramSlugType
        ? materiale => materiale.urlSlug === paramSlugType
        : materiale => materiale.type === bibliography[paramSlugId].type;
    const seletedFormat = options[options.findIndex(startValue)];

    const description = bannerDescriptions[seletedFormat.type];

    const ref = useRef();

    useEffect(() => {
        if (ref.current && ref.current.select && ref.current.select.inputRef) {
            const elem = ref.current.select.inputRef;
            elem.setAttribute("aria-label", "Vælg format");
        }
    }, []);

    return (
        <div>
            <div className="title">
                <h1><span>Du har valgt: </span>{citationType.formatTitle} </h1>
            </div>
            {description && <p className="citation-banner__text" dangerouslySetInnerHTML={{ __html: description || "" }} />}
            <h4>Alle felter med * skal som minimum udfyldes.</h4>
            {["1", "2"].includes(citationType.id) && fbiToken !== "error" && (
                <>
                    <h3>ISBN på materialet</h3>
                    <ImportUsingIsbn
                        setIsbnImportedData={setIsbnImportedData}
                        isbnImportedData={isbnImportedData}
                        citationType={citationType}
                    />
                </>
            )}
            {options.length > 1 && (
                <>
                    <h3>Format</h3>
                    <Select
                        aria-label="Vælg format"
                        ref={ref}
                        isSearchable={false}
                        options={options}
                        value={seletedFormat}
                        onChange={e => {
                            navigate(`/opret/${e.urlSlug}`);
                        }}
                        className={`react-select-container ${isbnImportedData ? "input--filled-out" : ""}`}
                    />
                </>
            )}
        </div>
    );
};

const programDescription = `Det kan være nyhedsudsendelser (f.eks.” Deadline”), underholdningsprogrammer (f.eks. "Kender du typen") eller serier (f.eks. "Game of Thrones").`
const musicDescription = `‘Musik’ kan bruges til at oprette referencer til et helt album eller et enkelt nummer indenfor klassisk eller moderne musik. Sidstnævnte forstås som alle typer musik der ikke er klassisk musik f.eks. pop, rock, jazz eller verdensmusik.`

const bookPartDescription = `Brug ‘del af bog’, hvis du vil registrere en del af en antologi, eller hvis bogen består af bidrag fra forskellige forfattere.`
const bookDescription = `Brug ‘Bog’ både hvis du vil registrere fysiske bøger, e- eller i-bøger eller bøger, der ligger som pdf.
Brug også denne kildetype, hvis du vil registrere et enkelt kapitel i en bog med kun én forfatter.
`

const journalDescription = `Brug ‘tidsskriftartikel’ hvis du vil registrere en artikel fra et magasin eller et blad, f. eks. Gaffa, Eurowoman eller Illustreret Videnskab.`
const websiteDescription = `Brug ‘Webside/Internetkilde’, hvis du vil registrere online materialer, som ikke kan oprettes med en af de andre kildetyper. Under "Format" kan du f.eks. vælge "Blogindlæg" eller "Side på websted".
<br />
<br />
Hvis der ikke er et specifikt format, til det indhold du ønsker at referere til, skal du vælge "Øvrige formater". Her har du selv mulighed for at navngive formatet. Eksempler på indhold der oprettes med "Øvrige formater" kan være kort, læserbreve, notater, powerpoint-præsentation, tale, teknisk rapport eller webinar. Husk kun at bruge denne kategori, hvis der ikke allerede er et specifikt format, der er dækkende for dit indhold. Online avis- eller tidsskriftartikler er eksempler på indhold, der har deres egne kildetyper. `



const visualArtworkDescription = `Brug ‘Kunstværk’ hvis du skal registrere et fotografi, et maleri, en skulptur eller lignende, og har set kunstværket på et fysisk sted eller på nettet.
Har du set kunstværket i en bog eller et tidsskrift, så registrér hele bogen eller tidsskriftsartiklen ved hjælp af disse kildetyper.`

const lawDescription = "‘Lov og andre retskilder’ bruges til at oprette referencer til love, lovbekendtgørelser, anordninger, bekendtgørelser, cirkulærer, cirkulærebeskrivelser, vejledninger og skrivelser.";

const bannerDescriptions = {
    websiteReview: websiteDescription,
    websiteWikipediaArticle: websiteDescription,
    websiteOtherformat: websiteDescription,
    websiteBlogPost: websiteDescription,
    websiteBlogComment: websiteDescription,
    websiteInformation: websiteDescription,
    websiteInterview: websiteDescription,
    websitePressRelease: websiteDescription,
    websiteBlogPost: websiteDescription,
    book: bookDescription,
    eBook: bookDescription,
    bookPart: bookPartDescription,
    eBookPart: bookPartDescription,
    lawOnline: lawDescription,
    lawPrinted: lawDescription,
    programOnly: programDescription,
    programEpisode: programDescription,
    programSerie: programDescription,
    journalType: journalDescription,
    journalOnlineType: journalDescription,
    report: `'Rapport/Grå litteratur' bruges til at oprette referencer til rapporter f.eks. forskningsrapporter, rapporter fra myndigheder og tekniske rapporter. Derudover kan du bruge skabelonen til at oprette referencer til andre typer grå litteratur som f.eks. pressemeddelelser.`,
    newspaper: `‘Avis’ kan bruges til at oprette referencer til artikler i aviser. Brug ‘Avis’ uanset om der refereres til den trykte udgave eller online udgaven f.eks. en artikel på politiken.dk.`,
    movieType: `‘Film’ kan bruges til at oprette referencer til f.eks. spillefilm, kortfilm eller dokumentarfilm.`,
    onlineRecordingsType: `‘Online optagelse’ kan bruges til at oprette referencer til f.eks. YouTube-videoer og vlogs.`,
    audioType: `‘Lydbog’ kan bruges til at oprette referencer til alle typer af lydbøger.`,
    musicSingleClassic: musicDescription,
    musicSingleModern: musicDescription,
    musicAlbumClassic: musicDescription,
    musicAlbumModern: musicDescription,
    thesis: `'Afhandling' bruges til at oprette referencer til bachelorprojekter, specialer og forskellige typer afhandlinger.`,
    newspaper: `‘Avis’ kan bruges til at oprette referencer til artikler i aviser. Brug ‘Avis’ uanset om der refereres til den trykte udgave eller online udgaven f.eks. en artikel på politiken.dk.`,
    visualArtworkPhysical: visualArtworkDescription,
    visualArtworkOnline: visualArtworkDescription,
    visualCartoonSerie: `Brug også ‘Tegneserie’ hvis du vil registrere en graphic novel.`
};

export default Banner;
