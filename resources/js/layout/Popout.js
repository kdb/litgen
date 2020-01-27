import React from 'react'
import { connect } from 'react-redux'
import { popoutClose } from '../store/actions/actionsPopout'
import { ButtonIcon } from '../components/Button'
import { IconClose } from '../components/Icons'

const SidebarParagraph = ({sidebarSection}) => {
    const { header, paragraph } = sidebarSection
    
    return (
        <div>
           {header && <h2>{header}</h2>}
            <div dangerouslySetInnerHTML={{__html: paragraph}} />
        </div>
    )
}

const Popout = ({ popoutClose, popout }) => {
    const { popoutOpen, popoutData } = popout
    
    if (popoutOpen) {
        const scrollableContainer = document.querySelector('.popout-content')
        if (scrollableContainer) {
            scrollableContainer.scrollTop = 0
        }
    }
    const { title, data } = popoutData
    
    if (!data) {
        return null
    }

    return (
        <aside className={`popout-container ${popoutOpen ? "popout-open" : ""}`} onClick={popoutClose}>
            <div className="popout" onClick={(e) => { e.stopPropagation() }}>
                <div className="popout-close">
                    <ButtonIcon onClick={popoutClose} > <IconClose width="40" height="40"/> </ButtonIcon>
                </div>
               <div className="popout-content">
                <h2 className="title">{title}</h2>
                {
                    data.map((sidebarSection, index) => <SidebarParagraph sidebarSection={sidebarSection} key={index} />)
                }
               </div>
            </div>
        </aside>
    )
}

export default connect((store) => ({ popout: store.reducerPopout }), { popoutClose })(Popout)
