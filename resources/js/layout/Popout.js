import React from 'react'
import { withRouter } from 'react-router-dom'
import { connect } from 'react-redux'
import { popoutOpen, popoutClose } from '../store/actions/actionsPopout'
import { ButtonIcon } from '../components/Button'
import { IconClose } from '../components/Icons'

const DummyContent = ({title}) => {
    return (
        <div>
            <h2>{title}</h2>
            <p>
            But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. 
            </p>
        </div>
    )
}

const Popout = ({ history, popoutOpen, popoutClose, popoutPage }) => {
    return (
        <div className={`popout-container ${popoutPage ? "popout-open" : ""}`} onClick={popoutClose}>
            <div className="popout" onClick={(e) => { e.stopPropagation() }}>
            {/* popoutOpen(true) */}
                <nav>
                    <ButtonIcon onClick={popoutClose} > <IconClose width="40" height="40"/> </ButtonIcon>
                </nav>
               <div className="popout-content">
                {
                    [true,true,true,true,true,true,true,true,true, true,true,true].map((i, index) => <DummyContent title={popoutPage} key={index} />)
                }
               </div>
            </div>
        </div>
    )
}

export default connect((store) => ({ popoutPage: store.reducerPopout.popoutPage }), { popoutOpen, popoutClose })(Popout)
