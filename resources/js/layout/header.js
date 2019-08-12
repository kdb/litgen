import React from 'react'
import { Link, withRouter } from 'react-router-dom'

import Button from '../components/button'

const Header = ({ history }) => {
    
    return <header className="site-header">
        <Link to="/">LOGO</Link>
        <Button onClick={() => { console.log("Toggle FAQ") }}>
            FAQ
        </Button>
    </header>
}

export default withRouter(Header)