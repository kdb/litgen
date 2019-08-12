import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/button'

import { IconPencil, IconTrash } from '../components/icons'

const literatureList = [
    {
        id: "12nkl123n12l",
        type: "Tekst / trykt bog",
        reference: "Bennike, S., Nyborg, L. & Trangbæk Hammer, M. (2005). Faglige forbindelser i dansk: Sprog, litteratur og film. [Frederiksberg], Dansklærerforeningens Forlag.",
        warnings: undefined
    },
    {
        id: "12nkl123n15",
        type: "Tekst / trykt bog",
        reference: "Bennike, S., Nyborg, L. & Trangbæk Hammer, M. (2005). Faglige forbindelser i dansk: Sprog, litteratur og film. [Frederiksberg], Dansklærerforeningens Forlag.",
        warnings: undefined
    },
    {
        id: "12nkl123n36l",
        type: "Tekst / blog",
        reference: "Stougård, N. (2019, 8. maj). Finalen. [blogindlæg] Lokaliseret på: http://www.nikolinest.dk/finalen.html",
        warnings: undefined
    },
    {
        id: "12nkl123n16l",
        type: "Tekst / webside",
        reference: "Holten, N. (2008, 20. februar). Etik. Lokaliseret d. 23. november 2009 på: http://fysio.dk/fafo/Etik/" ,
        warnings: undefined
    },
    {
        id: "12nkl123n26l",
        type: "Tekst / trykt bog",
        reference: "Bennike, S., Nyborg, L. & Trangbæk Hammer, M. (2005). " ,
        warnings: "! Denne kilde mangler info for at være udfyldt korrekt."
    },
    {
        id: "12nkl123n19l",
        type: "Tekst / webside",
        reference: "Skov, A. (2007). Referér korrekt!: Om udarbejdelse af bibliografiske referencer. København: Danmarks Biblioteksskole. Lokaliseret den 22. september 2009 på: http://vip.db.dk/tutorials/referencer/default.htm" ,
        warnings: undefined
    }
]

const LiteratureItem = ({ listItem }) => {
   return (
    <li className="site-main-list-item">
        <div>
            <h3 className="text-heading-02 text-color-secondary">{listItem.type}</h3>
            <p className="text-body-02 text-color-dim text-indent">{listItem.reference}</p>
            {
                listItem.warnings && <p className="text-body-02 text-color-accent">
                    {listItem.warnings}
                    <Link to="/" className="text-color-main"> Klik her eller på blyanten og ret kilde</Link>
                </p>
            }
        </div>
        <div className="site-main-list-item-buttons">
            <Button><IconPencil /></Button>
            <Button><IconTrash /></Button>
        </div>
    </li>
   )
}

const Home = () => {
    return (
        <div className="site-main-home">
            <div className="site-main-hero">
                <h1 className="text-heading-07 text-color-sky text-uppercase">Start din litteraturliste her</h1>
                <h2 className="text-heading-04 text-color-light">Find din kilde ude til venstre, så kommer du automatisk igang</h2>
                <p className="text-heading-01 text-color-sky text-italic">(Alle kilder vil blive vist i APA-format og eksporteret i alfabetisk rækkefølge)</p>
            </div>
            <div>
                <nav className="site-main-nav">
                    <div className="site-main-nav-header">
                        <Button><IconPencil /></Button>
                        <Button><IconTrash /></Button>
                        <h3 className="text-heading-05 text-color-secondary">Din liste</h3>
                    </div>
                    <div>
                        <Button>
                            Vis efter A - Å
                        </Button>
                        <Button>
                            Kopier liste
                        </Button>
                    </div>
                </nav>
                <ul className="site-main-list">
                    {
                        literatureList.map(listItem => <LiteratureItem 
                            key={listItem.id} 
                            listItem={listItem} 
                        /> )
                    }
                </ul>
                <div className="site-main-bottom">
                    <Button>Kopier liste</Button>
                </div>
            </div>
        </div>
    )
}

export default Home