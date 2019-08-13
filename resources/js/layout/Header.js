import React from 'react'
import { withRouter } from 'react-router-dom'

import Button from '../components/Button'

import Logo from '../components/Logo'

const Header = ({ history }) => {
    
    return <header className="header">
        <Logo color="text-color-light" />
        <Button onClick={() => { console.log("Toggle FAQ") }}>
            FAQ
        </Button>
    </header>
}

export default withRouter(Header)
