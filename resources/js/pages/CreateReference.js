import React from 'react'

import Forms from '../forms/Forms'
import Page404 from './Page404'

const CreateReference = (props) => {
    let Component = Forms[props.match.params.type];
    return Component ? (<Component { ...props }/>) : <Page404/>
}

export default CreateReference
