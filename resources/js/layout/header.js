import React from 'react'
import { withRouter } from 'react-router-dom'

import Button from '../components/button'

import Logo from '../components/logo'

const Header = ({ history }) => {
    
    return <header className="site-header">
        <Logo color="text-color-light" />
        <Button onClick={() => { console.log("Toggle FAQ") }}>
            FAQ
        </Button>
    </header>
}

export default withRouter(Header)