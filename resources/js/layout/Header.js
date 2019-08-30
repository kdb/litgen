import React from 'react'
import { popoutOpen } from '../store/actions/actionsPopout'
import { ButtonIcon } from '../components/Button'

import Logo from '../components/Logo'

const Header = ({ popoutOpen }) => {
    return (
        <header className='header'>
            <Logo color='text-color-light' />
            <ButtonIcon
                onClick={() => { popoutOpen("Hjælp") }}
            >
                Hjælp
            </ButtonIcon>
        </header>
    )
}

import { connect } from 'react-redux'

export default connect(null, { popoutOpen })(Header)