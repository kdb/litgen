import React from "react";
import ReactDOM from "react-dom";

import '../scss/style.scss';

const root = document.getElementById("AppRoot")
const App = function() {
  return <div class="banana">hello world</div>;
}

ReactDOM.render(<App />, root);
