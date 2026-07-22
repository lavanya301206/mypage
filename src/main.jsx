import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/header/Home/Home.jsx'
import About from './components/header/about/About.jsx'
import ContactUs from './components/header/contactUs/contactUs.jsx'
import User from './components/header/User/User.jsx'
import Github, { githubInfoLoader } from './components/header/Github/Github.jsx'
import login from './components/header/login/login.jsx'
import NotFound from './components/header/NotFound.jsx'

const router=createBrowserRouter([
  {
    path:'/',
    element:<Layout/>,
    children:[
      {
        path:'',
        element:<Home/>
      },
      {
        path:'about',
        element:<About/>
      },
      {
        path:'contactus',
        element:<ContactUs/>
      },
      {
        path:'user/:userid',
        element:<User/>
      },
      {
        path:'github',
        element:<Github/>,
        loader: githubInfoLoader
      },
      {
        path:'*',
        element:<NotFound/>
      },
      {
        path:'login',
        element:<login />
      },
    ]}
  ])
// const router=createBrowserRouter(
//   createRoutesFromElements(
//     <>
//     <Route path='/' element={<Layout />}>
//     <Route path=" " element={<Home />} />
//     <Route path="About" element={<About />} />
//     <Route path="contactUs" element={<contactUs/>}/>
//     </Route>
//     </>
//   )
// )
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
