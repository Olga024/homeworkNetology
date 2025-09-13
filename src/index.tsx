import React from 'react';
import ReactDOM from 'react-dom/client';
import Stars from './components/Stars';

const rootElement = document.getElementById('root');

if (!rootElement) throw new Error("Could not find element with id 'root'");

const root = ReactDOM.createRoot(rootElement);
root.render(<Stars count={5} />);