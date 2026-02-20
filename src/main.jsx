import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import MarksProvider from './MarksContext';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MarksProvider>
      <App />
    </MarksProvider>
  </StrictMode>,
)