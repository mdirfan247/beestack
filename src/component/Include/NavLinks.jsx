import { useEffect, useState } from 'react';
import { Link, Routes, Route, BrowserRouter, NavLink, useLocation } from 'react-router'
import myLogo from "/images/my-logo.png"
export default function NavLinks() {
const [toggle,Settoggle]=useState(false);
const [subtoggle,Setsubtoggle]=useState(false);
 const location = useLocation();
 

const toggle_fun = () => {
  Settoggle(!toggle);
};

function sub_menu(){
    Setsubtoggle(!subtoggle)
}

useEffect(() => {
  Settoggle(false);
  Setsubtoggle(false);
}, [location]);
 
    return (
        <>

            <header className="top-header top-header-bg">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7 col-md-6">
                            <div className="top-head-left">
                                <div className="top-contact">
                                    <h3>Support By : <a href="tel:918882739436">+91-8882739436</a></h3>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-5 col-md-6">
                            <div className="top-header-right">
                                <div className="top-header-social">
                                    <ul>
                                        <li>
                                            <a href="https://www.facebook.com/" target="_blank">
                                                <i className='bx bxl-facebook'></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://twitter.com/?lang=en" target="_blank">
                                                <i className='bx bxl-twitter'></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://www.linkedin.com/" target="_blank">
                                                <i className='bx bxl-linkedin-square'></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://www.instagram.com/" target="_blank">
                                                <i className='bx bxl-instagram'></i>
                                            </a>
                                        </li>
                                    </ul>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </header>
            {/* <!-- Top Header End -->

    <!-- Start Navbar Area --> */}
            <div className="navbar-area">
                {/* <!-- Menu For Mobile Device --> */}
                <div className="mobile-nav">
                  <div className="mobile-nav mean-container">
  <div className="mean-bar">

    <a onClick={toggle_fun}
      className="meanmenu-reveal"
      style={{ right: "0px", left: "auto", textAlign: "center", textIndent: "0px", fontSize: "18px" }}
    >
      <span><span><span></span></span></span>
    </a>

    <nav className="mean-nav">
      <div className="container">

        <nav className="navbar navbar-expand-md navbar-light">
          
          <Link className="navbar-brand" to="/">
            <img className="logo-one" alt="Logo" src="/images/my-logo.png" />
            <img className="logo-two" alt="Logo" src="/images/my-logo.png" />
          </Link>

          <div className="navbar-collapse mean-menu" id="navbarSupportedContent">

            <ul className="navbar-nav m-auto" style={{ display: toggle?'block':'none' }}>

              <li className="nav-item">
                <NavLink  className="nav-link" to="/">Home</NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/about">About</NavLink>
              </li>

              <li className="nav-item">

                <a href="javascript:0;" className="nav-link">
                  Services <i className="bx bx-caret-down"></i>
                </a>

                <ul className="dropdown-menu" style={{ display: subtoggle?'block': "none" }}>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/services/website-development">
                      Website Development
                    </NavLink>
                  </li>
                </ul>

                <a className="mean-expand" onClick={sub_menu} href="#" style={{ fontSize: "18px" }}>+</a>

              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/projects">Projects</NavLink>
              </li>

              <li className="nav-item"></li>

              <li className="nav-item mean-last">
                <NavLink className="nav-link" to="/contact-us">Contact Us</NavLink>
              </li>

            </ul>

            <div className="nav-side d-display">
              <div className="nav-side-item"></div>

              <div className="nav-side-item">
                <div className="get-btn">
                  <a className="default-btn btn-bg-two border-radius-50" href="/contact-us">
                    Get A Quote <i className="bx bx-chevron-right"></i>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </nav>

      </div>
    </nav>

  </div>

  <a className="logo active" href="/">
    <img className="logo-one" alt="Logo" src="/images/my-logo.png" />
    <img className="logo-two" alt="Logo" src="/images/my-logo.png" />
  </a>

</div>
                    
                </div>




                {/* <!-- Menu For Desktop Device --> */}
                <div className="main-nav">
                    <div className="container">
                        <nav className="navbar navbar-expand-md navbar-light ">
                            <NavLink className="navbar-brand" to="/">
                                <img src={myLogo} className="logo-one" alt="Logo" />
                                <img src={myLogo} className="logo-two" alt="Logo" />
                            </NavLink>

                            <div className="navbar-collapse mean-menu" id="navbarSupportedContent">
                                <ul className="navbar-nav m-auto">
                                    <li className="nav-item">
                                        <NavLink to="/" className={"nav-link "}>Home</NavLink>

                                    </li>
                                    <li className="nav-item">
                                        <NavLink to="/about" className={"nav-link "}>About</NavLink>

                                    </li>


                                    <li className="nav-item">
                                        <a href="javascript:0;" className="nav-link">
                                            Services
                                            <i className='bx bx-caret-down'></i>
                                        </a>
                                        <ul className="dropdown-menu">

                                            <li className="nav-item">
                                                <NavLink to="/services/website-development" className="nav-link">
                                                    Website Development
                                                </NavLink>
                                            </li>

                                            {/* <li className="nav-item">
                                                <NavLink to="/services/software-development" className="nav-link">
                                                    Software Development
                                                </NavLink>
                                            </li>
                                            <li className="nav-item">
                                                <NavLink to="/services/graphic-design" className="nav-link">
                                                  Graphic Design
                                                </NavLink>
                                            </li>
                                            <li className="nav-item">
                                                <NavLink to="/services/seo-services" className="nav-link">
                                                    SEO Services
                                                </NavLink>
                                            </li> */}

                                           
                                        </ul>
                                    </li>




 <li className="nav-item">
                                                <NavLink to="/projects" className="nav-link">
                                                   Projects
                                                </NavLink>
                                            </li>

 <li className="nav-item">
                                                {/* <NavLink to="/blogs" className="nav-link">
                                                   Blogs
                                                </NavLink> */}
                                            </li>

 <li className="nav-item">
                                                <NavLink to="/contact-us" className="nav-link">
                                                   Contact Us
                                                </NavLink>
                                            </li>
                                     





 
                                </ul>

                                <div className="nav-side d-display">
                                    <div className="nav-side-item">
                                        {/* <div className="search-box">
                                            <i className='bx bx-search'></i>
                                        </div> */}
                                    </div>

                                    <div className="nav-side-item">
                                        <div className="get-btn">
                                            <Link to="contact-us" className="default-btn btn-bg-two border-radius-50">Get A Quote
                                                <i className='bx bx-chevron-right'></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </nav>
                    </div>
                </div>

                <div className="side-nav-responsive">
                    <div className="container-max">
                        <div className="dot-menu">
                            <div className="circle-inner">
                                <div className="in-circle circle-one"></div>
                                <div className="in-circle circle-two"></div>
                                <div className="in-circle circle-three"></div>
                            </div>
                        </div>

                        <div className="container">
                            <div className="side-nav-inner">
                                <div className="side-nav justify-content-center align-items-center">
                                    <div className="side-nav-item nav-side">
                                        <div className="search-box">
                                            <i className='bx bx-search'></i>
                                        </div>
                                        <div className="get-btn">
                                            <a href="contact.html" className="default-btn btn-bg-two border-radius-50">Get A Quote
                                                <i className='bx bx-chevron-right'></i></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- End Navbar Area -->

        <!-- Search Overlay --> */}
            <div className="search-overlay">
                <div className="d-table">
                    <div className="d-table-cell">
                        <div className="search-layer"></div>
                        <div className="search-layer"></div>
                        <div className="search-layer"></div>

                        <div className="search-close">
                            <span className="search-close-line"></span>
                            <span className="search-close-line"></span>
                        </div>

                        <div className="search-form">
                            <form>
                                <input type="text" className="input-search" placeholder="Search here..." />
                                <button type="submit"><i className='bx bx-search'></i></button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>




        </>
    )
}