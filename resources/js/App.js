import React from 'react'
import { Route, Switch } from "react-router-dom";

import Header from './layout/Header'
import Footer from './layout/Footer'
import Navigation from './layout/Navigation'
import Popout from './layout/Popout'
import CookieConsent from './layout/CookieConsent'

import Home from './pages/Home'
import Citation  from './pages/Citation'
import Page404 from './pages/Page404'

const App = function() {
    return (
        <>
            <Header />
            <div className="main">
                <Navigation />
                <main className="main-routes">
                    <Switch>
                        <Route path="/" exact component={Home} />
                        <Route path="/opret/:type" component={Citation} />
                        <Route path="/rediger/:id" component={Citation} />
                        <Route component={Page404}/>
                    </Switch>
                </main>
                <Popout />
                <CookieConsent />
            </div>
            <div className="mobile-fallback">
                <p >
                    Læg mobiltelefonen og besøg litteraturlisteautomaten.dk via din tablet eller bærbare/stationære computer.
                    <br/><br/>
                    Herfra kan du komme igang med at lave din litteraturliste. 
                </p>
            </div>
            <Footer />
        </>
    )
}

export default App
