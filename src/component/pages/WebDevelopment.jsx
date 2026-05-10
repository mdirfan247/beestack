import { useParams } from "react-router";
import { Link } from "react-router";  
import website_development_img from "/images/website_development.jpg"
import trust_img from "/images/trust.jpg"
import growth from "/images/growth.jpg"
export default function WebDevelopmentPage() {
    const { id } = useParams();
  
    let my_data = id ? id.replace(/-/g, ' ') : "Web Development";

    return (
        <>
            {/* Inner Banner */}
            <div className="inner-banner">
                <div className="container">
                    <div className="inner-title text-center">
                        <h3 className="text-capitalize">{my_data} Solutions</h3>
                        <ul>
                            <li>
                                <Link to="/">Home</Link>
                            </li>
                            <li>
                                <i className='bx bx-chevrons-right'></i>
                            </li>
                            <li className="text-capitalize">{my_data}</li>
                        </ul>
                    </div>
                </div>
                <div className="inner-shape">
                    {/* Updated path to be relative to the public folder if needed */}
                    <img src="/images/shape/inner-shape.png" alt="BeeStack Shape" />
                </div>
            </div>

            {/* Service Details Area */}
            <div className="service-details-area pt-100 pb-70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="service-article">
                                <div className="service-article-img">
                                    <img src={website_development_img} alt="Web Development" />
                                </div>
                                <div className="service-article-content">
                                    <h2 className="text-capitalize">Professional {my_data} for Your Business</h2>
                                    <p>
                                        At <strong>BeeStack</strong>, I believe every business deserves a professional online presence without 
                                        breaking the bank. As a dedicated web developer, I build high-quality, fast, and secure websites 
                                        tailored to your specific needs. Whether you need a simple landing page or a complex e-commerce 
                                        platform, I provide <strong>affordable pricing</strong> with premium results.
                                    </p>

                                    <div className="row">
                                        <div className="col-lg-6 col-md-6">
                                            <ul className="service-article-list service-article-rs">
                                                <li><i className='bx bxs-check-circle'></i>Very Affordable Pricing</li>
                                                <li><i className='bx bxs-check-circle'></i>Mobile Friendly Design</li>
                                                <li><i className='bx bxs-check-circle'></i>Fast Loading Speed</li>
                                            </ul>
                                        </div>

                                        <div className="col-lg-6 col-md-6">
                                            <ul className="service-article-list">
                                                <li><i className='bx bxs-check-circle'></i>Easy to Manage Panels</li>
                                                <li><i className='bx bxs-check-circle'></i>SEO Optimized Code</li>
                                                <li><i className='bx bxs-check-circle'></i>24/7 Developer Support</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <p>
                                        A website is more than just a digital business card; it is your 24/7 salesperson. 
                                        I focus on creating websites that don't just look good, but actually help you get more 
                                        customers and grow your brand trust.
                                    </p>
                                </div>

                                <div className="service-article-another">
                                    <h2>How My Web Services Help You</h2>
                                    <p>
                                        In today’s world, if your business isn’t online, it basically doesn’t exist. 
                                        By working with BeeStack, you get a partner who understands both the code and 
                                        the business side of things. Here is why my service is a game-changer for you:
                                    </p>
                                    <div className="row">
                                        <div className="col-lg-6 col-sm-6">
                                            <div className="service-article-another-img">
                                                <img src={growth} alt="Growth" />
                                                <p className="mt-2"><strong>Grow Your Reach:</strong> Connect with customers across the globe.</p>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-sm-6">
                                            <div className="service-article-another-img">
                                                <img src={trust_img} alt="Trust" />
                                                <p className="mt-2"><strong>Build Trust:</strong> A professional site makes you look reliable.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="service-work-process">
                                    <h2>My Simple Working Process</h2>
                                    <p>
                                        I keep things simple: <strong>Discovery</strong> (we talk about your goals), 
                                        <strong>Design & Development</strong> (I build your site), and 
                                        <strong>Launch</strong> (we go live!). I guide you through every step so you 
                                        never feel lost in technical jargon.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="col-lg-4">
                            <div className="side-bar-area">
                                <div className="side-bar-widget">
                                    <h3 className="title">Other Services</h3>
                                    <div className="side-bar-categories">
                                        <ul>
                                            <li>
                                                <div className="line-circle"></div>
                                                <Link to="/service/web-development">Web Development</Link>
                                            </li>
                                            <li>
                                                <div className="line-circle"></div>
                                                <Link to="/service/ecommerce-solutions">E-commerce Solutions</Link>
                                            </li>
                                            <li>
                                                <div className="line-circle"></div>
                                                <Link to="/service/ui-ux-design">UI/UX Design</Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="side-bar-widget">
                                    <h3 className="title">Get Started Today</h3>
                                    <div className="p-3 bg-light text-center">
                                        <p>Ready to bring your business online with BeeStack?</p>
                                        <Link to="/contact-us" className="btn btn-primary">Contact Me Now</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}