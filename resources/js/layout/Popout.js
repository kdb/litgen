import React, { useEffect, useRef } from 'react'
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
    const ref = useRef(null)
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

    useEffect(() => {
        if (!ref.current) return

        if (popoutOpen) {
            ref.current.tabIndex = 0
            ref.current.focus()
        } else {
            ref.current.tabIndex = -1
            ref.current.focus()
        }
    }, [ref, popoutOpen])


    return (
        <aside  aria-modal={true} className={`popout-container ${popoutOpen ? "popout-open" : ""}`} onClick={popoutClose}  aria-expanded={popoutOpen}>
            <div className="popout" onClick={(e) => { e.stopPropagation() }} ref={ref} >
                <div className="popout-close">
                    {popoutOpen && <ButtonIcon onClick={popoutClose} aria-label="Luk hjælpe sektion"> <IconClose width="40" height="40"/> </ButtonIcon>}
                </div>
               <div className="popout-content">
                <h2 className="title">{title}</h2>
                {
                    popoutOpen && data.map((sidebarSection, index) => <SidebarParagraph sidebarSection={sidebarSection} key={index} />)
                }
               </div>
            </div>
        </aside>
    )
}

export default connect((store) => ({ popout: store.reducerPopout }), { popoutClose })(Popout)
