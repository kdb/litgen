import React from 'react'
import { Route, Switch, withRouter } from "react-router-dom";

import Header from './layout/Header'
import Footer from './layout/Footer'
import Navigation from './layout/Navigation'
import Popout from './layout/Popout'
import CookieConsent from './layout/CookieConsent'
import Webtrekk from './layout/Webtrekk'
import Survey from './layout/Survey'

import Home from './pages/Home'
import Citation  from './pages/Citation'
import Page404 from './pages/Page404'

const App = function({ location }) {
    return (
        <>
            <a className="offscreen skip-to-content" href="#content">Gå til hovedindhold</a>
            <Header />
            <Webtrekk path={location.pathname}/>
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
            {/* <Survey/> */}
            <div className="mobile-fallback" aria-hidden="true">
                <p >
                    Vil du igang med at lave en litteraturliste?
                    <br/><br/>
                    Læg mobiltelefonen og besøg litteraturlisteautomaten.dk via din tablet eller bærbare/stationære computer.
                </p>
            </div>
            <Footer />
        </>
    )
}

export default withRouter(App)
