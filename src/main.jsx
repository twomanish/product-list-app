console.log("🔥 main.jsx LOADED");
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
console.log("🔥 Before ReactDOM.createRoot");

const root = ReactDOM.createRoot(document.getElementById('root'));
console.log("🔥 root element:", root);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
console.log("🔥 After render");

