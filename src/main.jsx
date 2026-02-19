import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import ThemeContext from './context/ThemeContext.jsx'
import ProductContext from './context/ProductContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeContext>
        <ProductContext>
          <App />
        </ProductContext>
      </ThemeContext>
    </BrowserRouter>
  </StrictMode>,
)
