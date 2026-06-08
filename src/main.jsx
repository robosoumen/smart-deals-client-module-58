import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router'
import RootLayout from './Layout/RootLayout.jsx'
import Home from './Components/Home/Home.jsx'
import AllProducts from './Components/AllProducts/AllProducts.jsx'
import AuthProvider from './Context/AuthProvider.jsx'
import Register from './Pages/Register.jsx'
import MyBids from './Components/MyBids/MyBids.jsx'
import MyProducts from './Components/MyProducts/MyProducts.jsx'
import ProductDetails from './Components/ProductDetails/ProductDetails.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        element: <Home></Home>
      },
      {
        path:'/allProducts',
        element:<AllProducts></AllProducts>
      },
      {
        path: '/register',
        element:<Register></Register>
      },
      {
        path: '/myBids',
        element: <MyBids></MyBids>
      },
      {
        path: '/myProducts',
        element: <MyProducts></MyProducts>
      },
      {
        path: '/productDetails/:id',
        loader: ({params}) =>  fetch(`http://localhost:5000/product/${params.id}`),
        element: <ProductDetails></ProductDetails>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider><RouterProvider router={router}></RouterProvider></AuthProvider>
  </StrictMode>,
)
