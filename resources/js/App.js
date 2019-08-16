import React from 'react'
import { Route, Switch } from "react-router-dom";

import Header from './layout/Header'
import Footer from './layout/Footer'
import Navigation from './layout/Navigation'

import Home from './pages/Home'
import CreateReference from './pages/CreateReference'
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
                        <Route path="/opret/:type" component={CreateReference} />
                        <Route path="/rediger/:id" component={CreateReference} />
                        <Route component={Page404}/>
                    </Switch>
                </main>
            </div>
            <Footer />
        </>
    )
}

export default App
