import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter as Router } from "react-router-dom";

import { Provider } from 'react-redux'
import { createStore } from 'redux'
import { composeWithDevTools } from "redux-devtools-extension"

import App from './App'

import '../scss/style.scss';

import rootReducer from './store/reducers/rootReducer'

const store = createStore(rootReducer, composeWithDevTools())
const root = document.getElementById("AppRoot")

ReactDOM.render(
  <Router>
      <Provider store={store}>
        <App />
     </Provider>
  </Router>
, root);
