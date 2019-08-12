import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter as Router } from "react-router-dom";

import App from './app'

import '../scss/style.scss';

const root = document.getElementById("AppRoot")

ReactDOM.render(
  <Router>
    <App />
  </Router>
, root);
