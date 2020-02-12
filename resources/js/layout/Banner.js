import React, { useRef, useEffect } from "react";
import Select from "react-select";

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
    history,
    match,
    bibliography
}) => {
    const options = materialType.map(createOptionItem).sort(sortByLabel);

    const paramSlugType = match.params.type;
    const paramSlugId = match.params.id;

    const startValue = paramSlugType
        ? materiale => materiale.urlSlug === paramSlugType
        : materiale => materiale.type === bibliography[paramSlugId].type;
    const seletedFormat = options[options.findIndex(startValue)];

    const description = bannerDescriptions[seletedFormat.type];

    const ref = useRef();

    useEffect(() => {
        if (ref.current) {
            const elem = ref.current.select.inputRef;
            elem.setAttribute("aria-label", "Vælger til kildens materialetype");
        }
    }, []);

    return (
        <div>
            <div className="title">
                <h2>Du har valgt: </h2>
                <h1>{citationType.formatTitle}</h1>
            </div>
            {description && <p>{description}</p>}
            <h4>Alle felter med * skal som minimum udfyldes.</h4>
            {options.length > 1 && (
                <>
                    <h3>Format</h3>
                    <Select
                        ref={ref}
                        isSearchable={false}
                        options={options}
                        value={seletedFormat}
                        onChange={e => {
                            history.push(`/opret/${e.urlSlug}`);
                        }}
                        className="react-select-container"
                    />
                </>
            )}
        </div>
    );
};

const programDescription = `‘Program’ bruges til at oprette referencer til enkeltstående programmer, hele serier eller enkelte afsnit af serier. Det kan være nyhedsudsendelser (f.eks.” Deadline”), underholdningsprogrammer (f.eks. "Kender du typen") eller serier ("Game of Thrones").`
const musicDescription =  `‘Musik’ kan bruges til at oprette referencer til et helt album eller et enkelt nummer indenfor klassisk eller moderne musik. Sidstnævnte forstås som alle typer musik der ikke er klassisk musik f.eks. pop, rock, jazz eller verdensmusik.`

const bookPartDescription =  `Brug ‘del af bog’, hvis du vil registrere en del af en antologi, eller hvis bogen består af bidrag fra forskellige forfattere.`
const bookDescription = `Brug ‘Bog’ både hvis du vil registrere fysiske bøger, e- eller i-bøger eller bøger, der ligger som pdf.
Brug også denne kildetype, hvis du vil registrere et enkelt kapitel i en bog med kun én forfatter.
`

const journalDescription = `Brug ‘tidsskriftartikel’ hvis du vil registrere en artikel fra et magasin eller et blad, f. eks. Gaffa, Eurowoman eller Illustreret Videnskab.`
const websiteDescription = `Brug ‘Webside/Internetkilde’, hvis du vil registrere online materialer, som ikke kan oprettes med en af de andre kildetyper. Under ‘Format’ kan du f. eks. vælge ‘Blogkommentar’ eller ‘Wikipediartikel’. Hvis din tekst ikke er med, så vælg “andet format” og beskriv selv formatet, f.eks. abstract, kort, læserbrev, notat, powerpoint-præsentation, tale, teknisk rapport eller webinar.
Brug ikke denne kategori hvis du f. eks. vil registrere en online avis- eller tidsskriftartikel, da de har deres egne skabeloner.`

const visualArtworkDescription = `Brug ‘Kunstværk’ hvis du skal registrere et fotografi, et maleri, en skulptur eller lignende.
Har du set kunstværket i en bog eller et tidsskrift, så registrér hele bogen eller tidsskriftsartiklen ved hjælp af disse kildetyper.`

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
    programOnly: programDescription,
    programEpisode: programDescription,
    programSerie: programDescription,
    journalType: journalDescription,
    journalOnlineType: journalDescription,
    newspaper: `‘Avis’ kan bruges til at oprette referencer til artikler i aviser. Brug ‘Avis’ uanset om der refereres til den trykte udgave eller online udgaven f.eks. en artikel på politiken.dk.`,
    movieType: `‘Film’ kan bruges til at oprette referencer til f.eks. spillefilm, kortfilm eller dokumentarfilm.`,
    onlineRecordingsType: `‘Online optagelse’ kan bruges til at oprette referencer til f.eks. YouTube-videoer og vlogs. Bemærk at film uanset om de er gjort tilgængelige på YouTube oprettes med kildetypen ‘Film’.`,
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
