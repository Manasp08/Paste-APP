import { useState } from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import ViewPaste from './Components/ViewPaste'
import { Toaster } from "react-hot-toast";



import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Paste from './Components/Paste'

const router=createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div>
         <Navbar/>
         <Home/>
      </div>
    },
    {
      path:"/pastes",
      element:
      <div>
        <Navbar/>
        <Paste/>
      </div>
    },
    {
      path:"/pastes/:id",
      element:
      <div>
        <Navbar/>
        <ViewPaste/> 
      </div>
    }
  ]
)

function App() {
  

  return (
    <div>
      <RouterProvider router={router}/>
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  )
}

export default App
