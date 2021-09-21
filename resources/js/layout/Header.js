import React from 'react'
import { popoutOpen } from '../store/actions/actionsPopout'
import { ButtonIcon } from '../components/Button'

import Logo from '../components/Logo'
import { help } from '../data/siteContent'

const Header = ({ popoutOpen }) => {
    return (
        <header className='header'>
            <Logo color='text-color-light' />
            <ButtonIcon
                onClick={() => { popoutOpen(help) }}
                aria-label="Åben hjælpe sektion"
            >
                Hjælp
            </ButtonIcon>
        </header>
    )
}

import { connect } from 'react-redux'

export default connect(null, { popoutOpen })(Header)