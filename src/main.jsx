import React from 'react'
import { createRoot } from 'react-dom/client'
import { SurveyProvider } from './context/SurveyContext'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(<React.StrictMode><SurveyProvider><App /></SurveyProvider></React.StrictMode>)
