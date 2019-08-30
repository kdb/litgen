import React from 'react'
import { withRouter } from 'react-router-dom'

import { ButtonIcon } from '../components/Button'

import Logo from '../components/Logo'

const Header = ({ history }) => {
    return (
        <header className='header'>
            <Logo color='text-color-light' />
            <ButtonIcon
                onClick={() => {
                    console.log('Toggle FAQ')
                }}
            >
                Hjælp
            </ButtonIcon>
        </header>
    )
}

export default withRouter(Header)
