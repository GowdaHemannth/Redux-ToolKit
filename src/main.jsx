import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


// Here We need to import Two Important things 
import { Provider } from 'react-redux'
import { store } from './app/Store.js'
createRoot(document.getElementById('root')).render(
  //  Like Here store is Nothing but the Props that We need to Pass 
  <Provider store={store}>  
    <App />
  </Provider>,
)
