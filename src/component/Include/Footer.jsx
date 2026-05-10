import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router";

const Footer = (() => {
 
    return (
        <>
  {/* <!-- Footer Area End --> */}
<footer className="footer-area footer-bg">
    <div className="container">
        <div className="footer-top pt-100 pb-70">
            <div className="row">
                <div className="col-lg-4 col-sm-6">
                    <div className="footer-widget">
                        <div className="footer-logo m-0 p-0">
                            <h2 className="text-light">Bee Stack</h2>
                        </div>
                        <p>
                            We build fast, modern, and high-converting websites that help businesses grow online and get more customers.
                            Simple, clean, and result-driven solutions for your business.
                        </p>
                        <div className="footer-call-content">
                            <h3>Need Help? Let’s Talk</h3>
                            <span><a href="tel:8882739436">+91 88827 39436</a></span>
                            <i className='bx bx-headphone'></i>
                        </div>
                    </div>
                </div>


                <div className="col-lg-3 col-sm-6">
                    <div className="footer-widget pl-2">
                        <h3>Our Services</h3>
                        <ul className="footer-list">
                            <li><a href="#"><i className='bx bx-chevron-right'></i> Business Websites</a></li>
                            <li><a href="#"><i className='bx bx-chevron-right'></i> E-commerce Stores</a></li>
                            <li><a href="#"><i className='bx bx-chevron-right'></i> Custom Web Apps</a></li>
                            <li><a href="#"><i className='bx bx-chevron-right'></i> SEO Optimization</a></li>
                            <li><a href="#"><i className='bx bx-chevron-right'></i> UI/UX Design</a></li>
                            <li><a href="#"><i className='bx bx-chevron-right'></i> Website Redesign</a></li>
                            <li><a href="#"><i className='bx bx-chevron-right'></i> Maintenance & Support</a></li>
                        </ul>
                    </div>
                </div>


                <div className="col-lg-2 col-sm-6">
                    <div className="footer-widget pl-5">
                        <h3>Quick Links</h3>
                        <ul className="footer-list">
                            <li><a href="/"><i className='bx bx-chevron-right'></i> Home</a></li>
                            <li><a href="/about"><i className='bx bx-chevron-right'></i> About</a></li>
                            <li><a href="/projects"><i className='bx bx-chevron-right'></i> Portfolio</a></li>
                            <li><a href="/contact-us"><i className='bx bx-chevron-right'></i> Contact</a></li>
                        </ul>
                    </div>
                </div>

                <div className="col-lg-3 col-sm-6">
                    <div className="footer-widget pl-5">
                        <h3>Contact Details</h3>
                        <ul className="footer-list">
                            <li>
                                <a href="mailto:beestack88@gmail.com">
                                    <i className='bx bx-chevron-right'></i>
                                    beestack88@gmail.com
                                </a>
                            </li>
                            <li>
                                <a href="tel:918882739436">
                                    <i className='bx bx-chevron-right'></i>
                                    +91-8882739436
                                </a>
                            </li>
                            <li>
                                <a href="https://wa.me/918882739436">
                                    <i className='bx bx-chevron-right'></i>
                                    Chat on WhatsApp
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>


            </div>
        </div>

        <div className="copy-right-area">
            <div className="copy-right-text">
                <p>
                    © {new Date().getFullYear()} Bee Stack | All Rights Reserved
                </p>
            </div>
        </div>
    </div>
</footer>
{/* <!-- Footer Area End --> */}


{/* <!-- Floating Contact Buttons --> */}
<div className="floating-icons">

    <a href="https://wa.me/918882739436" className="float-whatsapp">
        <i className="fab fa-whatsapp"></i>
    </a>

    <a href="tel:918882739436" className="float-call">
        <i className="fas fa-phone"></i>
    </a>

</div>



        </>
    )

});

export default Footer;