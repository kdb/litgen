import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter as Router } from "react-router-dom";

import { Provider } from 'react-redux'
import { createStore } from 'redux'
import { composeWithDevTools } from "redux-devtools-extension"
import { persistStore, persistReducer } from 'redux-persist'
import { PersistGate } from 'redux-persist/integration/react'
import storage from 'redux-persist/lib/storage'
import reconciler from 'redux-persist/lib/stateReconciler/autoMergeLevel2'

import App from './App'

import '../scss/style.scss';

import rootReducer from './store/reducers/rootReducer'

const root = document.getElementById("AppRoot")
const persistConfig = {
  key: 'root',
  storage,
  stateReconciler: reconciler
}
const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = createStore(persistedReducer, composeWithDevTools())
const persistor = persistStore(store)

ReactDOM.render(
  <Router>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <App />
        </PersistGate>
     </Provider>
  </Router>
, root);
