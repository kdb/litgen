import React from 'react'
import { Routes, Route, useLocation } from "react-router-dom";

import Header from './layout/Header'
import Footer from './layout/Footer'
import Navigation from './layout/Navigation'
import Popout from './layout/Popout'
import CookieConsent from './layout/CookieConsent'
import Webtrekk from './layout/Webtrekk'

import Home from './pages/Home'
import Citation  from './pages/Citation'
import Page404 from './pages/Page404'

const App = function() {
    const location = useLocation();
    const currentLocation = location.pathname;
    return (
        <>
            <a className="offscreen skip-to-content" href="#content">Gå til hovedindhold</a>
            <Header />
            <Webtrekk path={currentLocation}/>
            <div className="main">
                <Navigation />
                <main className="main-routes">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/opret/:type" element={<Citation />} />
                        <Route path="/rediger/:id" element={<Citation />} />
                        <Route element={<Page404 />}/>
                    </Routes>
                </main>
                <Popout />
                <CookieConsent />
            </div>
            {/* <Survey/> */}
            <div className="mobile-fallback" aria-hidden="true">
                <p>
                    Vil du igang med at lave en litteraturliste?
                    <br/><br/>
                    Læg mobiltelefonen og besøg litteraturlisteautomaten.dk via din tablet eller bærbare/stationære computer.
                </p>
            </div>
            <Footer />
        </>
    )
}

export default App;
