import React from 'react'
import { Route, Switch, withRouter, matchPath} from "react-router-dom";

const Home = () => <div>Home</div>
const CreateType = () => <div>CreateType</div>
const Page404 = () => <div>page404</div>

const App = function() {
    return (
        <div>
            <header>Header</header>
            <nav>Nav</nav>
            <main>
                <Switch>
                    <Route path="/" exact component={Home} />
                    <Route path="/opret/:type" component={CreateType} />
                    <Route component={Page404}/>
                </Switch>
            </main>
            <footer>footer</footer>
        </div>
    )
}

export default App