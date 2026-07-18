import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ContextProvider } from './context/MyContext.jsx'
import TestComponents from './components/TestComponents.jsx'
import { MyShop, MyShopContextProvider } from './context/MyWebsite.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
//   <ContextProvider>
//  <TestComponents />
//   </ContextProvider>


<MyShopContextProvider>
  <App/>
</MyShopContextProvider>
   
  // </StrictMode>,
)
