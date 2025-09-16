// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// 1. Import AOS
import AOS from 'aos';
import 'aos/dist/aos.css'; // Don't forget to import the CSS styles

// 2. Initialize AOS with some default settings
AOS.init({
  duration: 1000, // Animation duration in milliseconds
  once: true,     // Animate elements only once while scrolling down
  offset: 100,      // Animate when the element is 100px from the viewport
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);