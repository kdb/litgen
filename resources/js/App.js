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
            <a class="offscreen skip-to-content" href="#content">Gå til hovedindhold</a>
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
            <Footer />
        </>
    )
}

export default App
