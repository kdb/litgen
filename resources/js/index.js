import React from "react";
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from "react-router-dom";
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import { composeWithDevTools } from "redux-devtools-extension";
import { persistStore, persistReducer, createMigrate } from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';
import storage from 'redux-persist/lib/storage';
import reconciler from 'redux-persist/lib/stateReconciler/autoMergeLevel2';
import { ApolloProvider } from '@apollo/client';
import App from './App';
import '../scss/style.scss';
import rootReducer from './store/reducers/rootReducer';
import { version, migrations } from './store/migrations';
import { fbiApiClient } from "./util/apolloCielnts";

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

root.render(
    <Router>
        <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
                <ApolloProvider client={fbiApiClient}>
                    <App />
                </ApolloProvider>
            </PersistGate>
        </Provider>
    </Router>
)
