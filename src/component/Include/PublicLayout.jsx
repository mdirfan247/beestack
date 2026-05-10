// import { Link, Routes,Route, BrowserRouter } from 'react-router' 
import { BrowserRouter, Link, Outlet, Route, Routes } from 'react-router';
import HomePage from '../pages/Home';
import NavLinks from './NavLinks';
import AboutPage from '../pages/About';
import ServicesPage from '../pages/Services';
import Footer from './Footer';
import ScrollToTop from '../../ScrollToTop';

const PublicLayout = (() => {
  return (
    <>
      <ScrollToTop/>
      <NavLinks />
      <Outlet />
      <Footer />


    </>
  )

});

export default PublicLayout;