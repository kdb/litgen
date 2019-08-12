import React from 'react'
import { Route, Switch } from "react-router-dom";

import Header from './layout/header'
import Footer from './layout/footer'
import Navigation from './layout/navigation'

import Home from './pages/home'
import Page404 from './pages/page404'

const CreateType = () => <div>CreateType</div>

const App = function() {
    return (
        <div>
            <Header />
            <main className="site-main">
                <Navigation />
                <div className="site-main-routes">
                    <Switch>
                        <Route path="/" exact component={Home} />
                        <Route path="/opret/:type" component={CreateType} />
                        <Route component={Page404}/>
                    </Switch>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default App