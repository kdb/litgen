import React from "react";
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from "react-router-dom";

import { Provider } from 'react-redux'
import { createStore } from 'redux'
import { composeWithDevTools } from "redux-devtools-extension"
import { persistStore, persistReducer, createMigrate } from 'redux-persist'
import { PersistGate } from 'redux-persist/integration/react'
import storage from 'redux-persist/lib/storage'
import reconciler from 'redux-persist/lib/stateReconciler/autoMergeLevel2'
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client'

import App from './App'

import '../scss/style.scss';

import rootReducer from './store/reducers/rootReducer'
import { version, migrations } from './store/migrations'

const container = document.getElementById("AppRoot")
const root = createRoot(container)
const persistConfig = {
    key: 'root',
    storage,
    stateReconciler: reconciler,
    migrate: createMigrate(migrations),
    version: version,
}
const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = createStore(persistedReducer, composeWithDevTools())
const persistor = persistStore(store)

const fbiApiClient = new ApolloClient({
    uri: 'https://fbi-api.dbc.dk/opac/graphql',
    cache: new InMemoryCache(),
    headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer 27b008bd226dc6e1d8bea01ade2be41e62591839"
    }
});

root.render(
    <ApolloProvider client={fbiApiClient}>
        <Router>
            <Provider store={store}>
                <PersistGate loading={null} persistor={persistor}>
                    <App />
                </PersistGate>
            </Provider>
        </Router>
    </ApolloProvider>
)



