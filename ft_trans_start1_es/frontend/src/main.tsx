import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/index.css';
import './components/i18n';

createRoot(document.getElementById('root')!).render(<App />);
