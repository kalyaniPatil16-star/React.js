import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Calculator from './calc';
import Calculator1 from './thesaurus';
import Factorial from './factorial';
import reportWebVitals from './reportWebVitals';
import String from './string'
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Calculator num1="3" num2="2" />
    <Factorial num1 = "5"/>
    <Calculator1 n1="8" n2="5" n3="1"></Calculator1>
     <String/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
