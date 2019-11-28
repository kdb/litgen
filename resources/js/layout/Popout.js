import React from 'react'
import { connect } from 'react-redux'
import { popoutClose } from '../store/actions/actionsPopout'
import { ButtonIcon } from '../components/Button'
import { IconClose } from '../components/Icons'

const DummyContent = ({title}) => {
    return (
        <div>
            <h2>{title || "Title"}</h2>
            <p>
            But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. 
            </p>
        </div>
    )
}

const Popout = ({ popoutClose, sidebarPopout }) => {
    if (sidebarPopout === null) {
        const scrollableContainer = document.querySelector('.popout-content')
        if (scrollableContainer) {
            scrollableContainer.scrollTop = 0
        }
    }
    return (
        <aside className={`popout-container ${sidebarPopout ? "popout-open" : ""}`} onClick={popoutClose}>
            <div className="popout" onClick={(e) => { e.stopPropagation() }}>
                <div className="popout-close">
                    <ButtonIcon onClick={popoutClose} > <IconClose width="40" height="40"/> </ButtonIcon>
                </div>
               <div className="popout-content">
                {
                    [true,true,true,true,true,true,true,true,true, true,true,true].map((i, index) => <DummyContent title={sidebarPopout} key={index} />)
                }
               </div>
            </div>
        </aside>
    )
}

export default connect((store) => ({ sidebarPopout: store.reducerPopout.sidebarPopout }), { popoutClose })(Popout)
