import { NavLink } from "react-router";

export default function AboutPage() {
    return (
        <>
        
           

       {/* <!-- Inner Banner --> */}
<div className="inner-banner">
    <div className="container">
        <div className="inner-title text-center">
            <h3>About Us</h3>
            <ul>
                <li>
                  <NavLink to="/">Home</NavLink>
                </li>
                <li>
                    <i className='bx bx-chevrons-right'></i>
                </li>
                <li>About Us</li>
            </ul>
        </div>
    </div>
    <div className="inner-shape">
        <img src="images/shape/inner-shape.png" alt="Images"/>
    </div>
</div>
{/* <!-- Inner Banner End --> */}


{/* <!-- About Area --> */}
<div className="about-area ptb-100">
    <div className="container">
        <div className="row align-items-center">

            <div className="col-lg-6">
                <div className="about-play">
                    <img src="/images/about/about-img1.jpg" alt="About Bee Stack"/>
                    <div className="about-play-content">
                        <h2>We Build Websites That Grow Your Business</h2>
                    </div>
                </div>
            </div>

            <div className="col-lg-6">
                <div className="about-content ml-25">
                    <div className="section-title">
                        <span className="sp-color2">2+ Years of Experience</span>
                        <h2>About Bee Stack</h2>
                        <p>
                            Bee Stack helps businesses grow online by building fast, modern, and user-friendly websites. 
                            We focus on clean design, performance, and results so your website not only looks good but also brings more customers.
                        </p>
                    </div>

                    <div className="row">
                        <div className="col-lg-6 col-md-6">
                            <ul className="about-list text-start">
                                <li><i className='bx bxs-check-circle'></i> Business Website Development</li>
                                <li><i className='bx bxs-check-circle'></i> E-Commerce Stores</li>
                                <li><i className='bx bxs-check-circle'></i> Custom Web Applications</li>
                            </ul>
                        </div>

                        <div className="col-lg-6 col-md-6">
                            <ul className="about-list about-list-2 text-start">
                                <li><i className='bx bxs-check-circle'></i> Hosting & Deployment</li>
                                <li><i className='bx bxs-check-circle'></i> Website Optimization</li>
                                <li><i className='bx bxs-check-circle'></i> Maintenance & Support</li>
                            </ul>
                        </div>
                    </div>

                    <p className="about-content-text">
                        We work with startups and businesses to create websites that increase visibility, generate leads, 
                        and help you grow faster in the digital world.
                    </p>
                </div>
            </div>

        </div>
    </div>
</div>
{/* <!-- About Area End --> */}


{/* <!-- Why Choose Us Area --> */}
<div className="choose-area pt-100 pb-70">
    <div className="container">
        <div className="row">

            <div className="col-lg-6">
                <div className="choose-content mr-20">
                    <div className="section-title">
                        <span className="sp-color1">Why Choose Us</span>
                        <h2>We Focus on Results, Not Just Design</h2>
                        <p>
                            We don’t just build websites — we create solutions that help your business grow. 
                            Every project is designed to improve performance, user experience, and conversions.
                        </p>
                    </div>

                    <div className="row">
                        <div className="col-lg-6 col-6">
                            <div className="choose-content-card">
                                <div className="content">
                                    <i className="fa-solid fa-award"></i>
                                    <h3>Expert Team</h3>
                                </div>
                                <p>Skilled developers focused on quality, performance, and modern design.</p>
                            </div>
                        </div>

                        <div className="col-lg-6 col-6">
                            <div className="choose-content-card">
                                <div className="content">
                                    <i className="fa-solid fa-headset"></i>
                                    <h3>Fast Support</h3>
                                </div>
                                <p>Quick response and reliable support whenever you need help.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="col-lg-6">
                <div className="choose-img">
                    <img src="/images/choose-img.jpg" alt="Why Choose Bee Stack"/>
                </div>
            </div>

        </div>
    </div>
</div>
{/* <!-- Why Choose Us End --> */}
 


      
 

        </>
    )
}
 