import React, { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from "react-router-dom";
import Header from './layout/Header'
import Footer from './layout/Footer'
import Navigation from './layout/Navigation'
import Popout from './layout/Popout'
import CookieConsent from './layout/CookieConsent'
import Webtrekk from './layout/Webtrekk'
import Home from './pages/Home'
import Citation from './pages/Citation'
import Page404 from './pages/Page404'
import { getFbiToken } from './util/apolloCielnts';
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { Loading } from './components/Loading';

const App = function () {
    const location = useLocation();
    const currentLocation = location.pathname;
    const [fbiToken, setFbiToken] = useState(null);
    const client = new ApolloClient({
        link: new HttpLink({
            uri: 'https://fbi-api.dbc.dk/opac/graphql', fetch, headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${fbiToken}`
            }
        }),
        cache: new InMemoryCache(),
    });

    useEffect(() => {
        getFbiToken(setFbiToken);
    }, [getFbiToken]);

    return (
        <>
            <CookieConsent />
            <a className="offscreen skip-to-content" href="#content">Gå til hovedindhold</a>
            <Header />
            <Webtrekk path={currentLocation} />
            <div className="main">
                <Navigation />
                {!fbiToken && <div className="loading-block"> <Loading type="content" /> </div>}
                {fbiToken && (
                    <ApolloProvider client={client}>
                        <main className="main-routes">
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/opret/:type" element={<Citation fbiToken={fbiToken} />} />
                                <Route path="/rediger/:id" element={<Citation fbiToken={fbiToken} />} />
                                <Route element={<Page404 />} />
                            </Routes>
                        </main>
                    </ApolloProvider>
                )}
                <Popout />
            </div>
            {/* <Survey/> */}
            <div className="mobile-fallback" aria-hidden="true">
                <p>
                    Vil du igang med at lave en litteraturliste?
                    <br /><br />
                    Læg mobiltelefonen og besøg litteraturlisteautomaten.dk via din tablet eller bærbare/stationære computer.
                </p>
            </div>
            <Footer />
        </>
    )
}

export default App;
