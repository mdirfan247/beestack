import { useEffect, useRef, useState } from 'react'

import './App.css'

import Header from './component/Include/PublicLayout'
import Footer from './component/Include/Footer'

import { Link, Routes, Route, BrowserRouter } from 'react-router'
 
import HomePage from './component/pages/Home'
import AboutPage from './component/pages/About'
import ServicesPage from './component/pages/Services'
import BlogsPage from './component/pages/Blogs'
import ContactPage from './component/pages/Contact'
import ServiceDetails from './component/pages/ServiceDetails'
import Projects from './component/pages/Projects'
import BlogDetails from './component/pages/blog-details'
 
import PublicLayout from './component/Include/PublicLayout'
import AdminLayout from './admin/include/AdminLayout'
import AdminIndex from './admin'
import BlogList from './admin/BlogList'
import EditBlog from './admin/EditBlog'
import AddBlogs from './admin/AddBlogs'
import ScrollToTop from './ScrollToTop'
import AdminRoute from './admin/include/AdminCheck'
import Login from './admin/Login'
import AdminCheck from './admin/include/AdminCheck'
import WebDevelopmentPage from './component/pages/WebDevelopment'
 
 




function MyApp() {

  useEffect(() => {
  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }
}, []);

  return (
    <>
    
      <BrowserRouter>
      

        <Routes>
  
          <Route element={<PublicLayout/>}>

              <Route path={'/'} element={<HomePage />} />
              <Route path={'/about'} element={<AboutPage />} />

              <Route path={'/services'} element={<ServicesPage />} >
                
                <Route path={':id'} element={<WebDevelopmentPage/>} />
                <Route path={':id'} element={<WebDevelopmentPage/>} />
              
    
              </Route>

              <Route path={'/projects'} element={<Projects />} />
    
              <Route path={'/blogs'} element={<BlogsPage />} />
              <Route path={'blog-details/:slug'} element={<BlogDetails/>}/>
              <Route path={'/contact-us'} element={<ContactPage />} />
              <Route path={'/login'} element={<Login />} />
          </Route>



        </Routes>



        {/* <Routes>
            <Route path='/admin' element={
              <AdminCheck>
                   <AdminLayout/>
              </AdminCheck>
              
              }>
                <Route index  element={<AdminIndex/>} />
                <Route path='blog-list'  element={<BlogList/>} />
                <Route path='edit-blog/:slug' element={<EditBlog/>} />
                <Route path='add-blogs' element={<AddBlogs/>} />
          </Route>
        </Routes>
  */}
      </BrowserRouter>




    </>
  )
}


export default MyApp;
