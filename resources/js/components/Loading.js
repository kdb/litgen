import React from 'react'
import SyncLoader from "react-spinners/SyncLoader";

export const Loading = ({ type, color }) => {
    const sizes = {
        button: 10,
        content: 15
    }
    return (
        <SyncLoader
            color={color || "#026e80"}
            loading={true}
            size={sizes[type] || 10}
            aria-label="Indlæser indhold"
            data-testid="loader"
        />
    )
}

export default {}
