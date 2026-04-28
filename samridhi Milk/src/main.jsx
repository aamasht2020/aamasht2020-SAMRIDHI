import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './store/store'

import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Media from './components/Media/Media.jsx'
import Services from './components/Services/Services.jsx'
import Login from './components/Login/Login.jsx'
import Register from './components/Register/Register.jsx'
import Layout from './components/Layout.jsx'
import Contact from './components/Contact/Contact.jsx'
import Products from './components/Products/Products.jsx'
import Governce from './components/Governce/Governce.jsx'
import AdhokMilk from './components/Adhok Milk/AdhokMilk.jsx'
import ForYearly from './components/ForYearly/ForYearly.jsx'
import Board from './components/Board/Board.jsx'
import Management from './components/Management/Management.jsx'
import GeneralMeet from './components/GeneralMeet/GeneralMeet.jsx'
import BreedingServices from './components/Breeding/BreedingServices.jsx'
import AdvisoryServices from './components/Advisory/Advisoryservices.jsx'
import FodderDevelopment from './components/Fodder/Fodderdevelopment.jsx'
import VeterinaryServices from './components/Veterinaryservices/Veterinaryservices.jsx'
import ModelDairyFarm from './components/Modeldairyfarm/Modeldairyfarm.jsx'
import VendorEnquiry from './components/VendorEnquary/VendorEnquary.jsx'
import VendorRegistration from './components/VendorRegistration/VendorRegistration.jsx'
import Sports2026 from './components/Sports2026/Sports2026.jsx'
import MCCInauguration from './components/MCCInauguration.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "", element: <Home /> },
      { path: "home", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "media", element: <Media /> },
      { path: "services", element: <Services /> },
      { path: "Products", element: <Products /> },
      { path: "Governce", element: <Governce /> },
      { path: "contact", element: <Contact /> },
      { path: "Login", element: <Login /> },
      { path: "register", element: <Register /> },

      // Bulk Orders
      { path: "bulk-orders/adhoc", element: <AdhokMilk /> },
      { path: "bulk-orders/yearly", element: <ForYearly /> },

      // Team
      { path: "team/board", element: <Board /> },
      { path: "team/management", element: <Management /> },

      // Life at Samridhi
      { path: "life-at-samridhi/agm", element: <GeneralMeet /> },
      { path: "life-at-samridhi/sports/2026", element: <Sports2026 /> },

      // Gallery
      { path: "gallery/mcc-inauguration", element: <MCCInauguration /> },

      // Services
      { path: "services/breeding", element: <BreedingServices /> },
      { path: "services/advisory", element: <AdvisoryServices /> },
      { path: "services/fodder", element: <FodderDevelopment /> },
      { path: "services/veterinary", element: <VeterinaryServices /> },
      { path: "services/dairy-farm", element: <ModelDairyFarm /> },

      // Vendor
      { path: "vendor/enquiry", element: <VendorEnquiry /> },
      { path: "vendor/registration", element: <VendorRegistration /> },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)