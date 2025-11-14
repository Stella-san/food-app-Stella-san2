import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './pages/App.jsx'
import Info from './pages/Infomation.jsx'
import Profil from './pages/Profile.jsx'


const router = createBrowserRouter([
  {
    path:"/",element:<App/>
  },
  {
    path:"/info/:produkt",element:<Info/>
  },
  {
    path:"/profil",element:<Profil/>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)

