
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from 'react-router';
import { useState } from 'react';
export default function HomePage() {

    const [result, setResult] = useState("");
    const [isSending, setIsSending] = useState(false);

    const handleFormSubmit = async (event) => {
        event.preventDefault();
        setIsSending(true);
        setResult("Sending...");

        const formData = new FormData(event.target);
        
        // Use your Web3Forms Access Key here
        formData.append("access_key", "39ca3fca-3149-4879-8c54-315f2ade573f");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setResult("Success! I will get back to you soon.");
                event.target.reset(); // Clears the form fields
            } else {
                setResult("Error: " + data.message);
            }
        } catch (error) {
            setResult("Oops! Something went wrong. Please try again.");
        } finally {
            setIsSending(false);
        }
    };
    return (
        <>

            {/* <!-- Banner Area --> */}
            <div className="banner-slider-area">
                <div className="banner-slider ">
                    <Swiper
                        spaceBetween={50}
                        slidesPerView={1}
                        loop
                        onSlideChange={() => console.log('slide change')}
                        >
                        <SwiperSlide className="bg-danger" >
                            <div className="banner-item item-bg1">
                                <div className="d-table">
                                    <div className="d-table-cell">
                                        <div className="container">
                                            <div className="banner-item-content">
                                               <span>Websites That Bring Customers</span>

<h1>Grow Your Business With Better Website</h1>

<p>We build fast, SEO-friendly websites that help your business attract more clients and grow online.</p>
                                                <div className="banner-btn">
                                                   <Link to='/about' className="default-btn btn-bg-two border-radius-50">
    Learn More <i className='bx bx-chevron-right'></i>
</Link>

<Link to='/contact-us' className="default-btn btn-bg-one border-radius-50 ml-20">
    Get Free Audit <i className='bx bx-chevron-right'></i>
</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>

                            <div className="banner-item item-bg2">
                                <div className="d-table">
                                    <div className="d-table-cell">
                                        <div className="container">
                                            <div className="banner-item-content">
                                              <span>Custom Web Solutions</span>

<h1>Build a Strong Online Presence</h1>

<p>We create modern, responsive websites and eCommerce stores that help you reach more customers.</p>
                                                <div className="banner-btn">
                                                   <Link to='/about' className="default-btn btn-bg-two border-radius-50">
    Learn More <i className='bx bx-chevron-right'></i>
</Link>

<Link to='/contact-us' className="default-btn btn-bg-one border-radius-50 ml-20">
    Get a Quote <i className='bx bx-chevron-right'></i>
</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>

                            <div className="banner-item item-bg3">
                                <div className="d-table">
                                    <div className="d-table-cell">
                                        <div className="container">
                                            <div className="banner-item-content">
                                               <span>Improve Your Website</span>

<h1>Turn Visitors Into Customers</h1>

<p>We fix slow and outdated websites to improve speed, design, and conversions for better results.</p>
                                                <div className="banner-btn">
                                                   <Link to='/about' className="default-btn btn-bg-two border-radius-50">
    Learn More <i className='bx bx-chevron-right'></i>
</Link>

<Link to='/contact-us' className="default-btn btn-bg-one border-radius-50 ml-20">
    Fix My Website <i className='bx bx-chevron-right'></i>
</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                    </Swiper>
                </div>
            </div>
            {/* <!-- Banner Area End --> */}






            {/* <!-- About Area --> */}
            <div className="about-area ptb-100">
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-lg-6">
                          <div className="about-content mr-20">
    <div className="section-title">
        <span className="sp-color2">2+ Years of Experience</span>
        <h2>Bee Stack – Helping Businesses Grow Online</h2>
        <p>
            At Bee Stack, we build fast, responsive, and SEO-friendly websites designed to help businesses get more customers.
            With over 2 years of experience in full-stack development, we create modern, scalable solutions that focus on
            performance, user experience, and real business results. Whether it's a business website or an online store,
            we ensure every project delivers value and growth.
        </p>
    </div>
    <div className="row">
        <div className="col-lg-6 col-6">
            <div className="about-content-card">
                <i className="flaticon-practice"></i>
                <h3>Professional Work</h3>
                <p>We build modern, responsive websites using clean code and best practices to ensure high performance and scalability.</p>
            </div>
        </div>

        <div className="col-lg-6 col-6">
            <div className="about-content-card">
                <i className="flaticon-help"></i>
                <h3>Reliable Support</h3>
                <p>We provide quick support and regular updates to keep your website running smoothly and performing at its best.</p>
            </div>
        </div>
    </div>
</div>
                        </div>

                        <div className="col-lg-6">
                            <div className="about-img">
                                <img src="/images/about/about-img1.jpg" alt="Bee Stack Web Development" />
                                <div className="sub-content">
                                    <img src="/images/about/about-img2.jpg" alt="Satisfied Clients" />
                                    <div className="content">
                                        <h3>100+</h3>
                                        <span>Satisfied Clients</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- About Area End --> */}


         {/* <!-- Services Area --> */}
<section className="services-area pt-100 pb-70">
    <div className="container">
        <div className="section-title text-center">
            <span className="sp-color1">Our Services</span>
            <h2>Services That Help You Get More Customers</h2>
            <p className="margin-auto">
                At Bee Stack, we provide result-driven web solutions designed to grow your business. From high-converting
                websites to powerful web applications and SEO optimization, we focus on delivering real value, better
                performance, and measurable results.
            </p>
        </div>
        <div className="row pt-45">
            <div className="col-lg-3 col-sm-6">
                <div className="services-card">
                    <i className="flaticon-web-development"></i>
                    <h3><a href="javascript:0;">Business Website</a></h3>
                    <p>Get a professional, responsive website designed to attract more customers and build trust online.
                        &nbsp;
                        <br />
                        &nbsp;
                        &nbsp;
                    </p>
                    <a href="javascript:0;" className="learn-btn">Get Started <i
                        className='bx bx-chevron-right'></i></a>
                </div>
            </div>

            <div className="col-lg-3 col-sm-6">
                <div className="services-card">
                    <i className="flaticon-consulting"></i>
                    <h3><a href="javascript:0;">Custom Web Apps</a></h3>
                    <p>Build powerful and scalable web applications to automate processes and improve business efficiency.</p>
                    <a href="javascript:0;" className="learn-btn">Get Started <i
                        className='bx bx-chevron-right'></i></a>
                </div>
            </div>

            <div className="col-lg-3 col-sm-6">
                <div className="services-card">
                    <i className="flaticon-consulting"></i>
                    <h3><a href="javascript:0;">UI/UX Design</a></h3>
                    <p>Create modern and user-friendly designs that improve user experience and increase engagement.</p>
                    <a href="javascript:0;" className="learn-btn">Get Started <i
                        className='bx bx-chevron-right'></i></a>
                </div>
            </div>

            <div className="col-lg-3 col-sm-6">
                <div className="services-card">
                    <i className="flaticon-stats"></i>
                    <h3><a href="javascript:0;">SEO Optimization</a></h3>
                    <p>Improve your website ranking, increase traffic, and get more leads with effective SEO strategies.</p>
                    <a href="javascript:0;" className="learn-btn">Get Started <i
                        className='bx bx-chevron-right'></i></a>
                </div>
            </div>
        </div>
    </div>

    <div className="service-shape">
        <img src="/images/shape/service-shape1.png" alt="Services Shape" />
    </div>
</section>
{/* <!-- Services Area End --> */}

{/* <!-- Work Process Area --> */}
<section className="work-process-area pt-100 pb-70">
    <div className="container">
        <div className="section-title text-center">
            <span className="sp-color2">Our Working Process</span>
            <h2>Simple Process to Build Websites That Get Results</h2>
        </div>

        <div className="row pt-45">
            <div className="col-lg-3 col-sm-6">
                <div className="work-process-card">
                    <i className="flaticon-project"></i>
                    <h3>Discovery</h3>
                    <p>We understand your business, target audience, and goals to create the right solution.</p>
                    <div className="number">01</div>
                </div>
            </div>

            <div className="col-lg-3 col-sm-6">
                <div className="work-process-card">
                    <i className="flaticon-chip"></i>
                    <h3>Planning</h3>
                    <p>We plan the structure and design focused on user experience and conversions.</p>
                    <div className="number">02</div>
                </div>
            </div>

            <div className="col-lg-3 col-sm-6">
                <div className="work-process-card">
                    <i className="flaticon-effective"></i>
                    <h3>Development</h3>
                    <p>We build a fast, responsive, and SEO-friendly website using modern technologies.</p>
                    <div className="number">03</div>
                </div>
            </div>

            <div className="col-lg-3 col-sm-6">
                <div className="work-process-card">
                    <i className="flaticon-bullhorn"></i>
                    <h3>Launch</h3>
                    <p>We deliver and launch your website, ensuring it performs well and brings results.</p>
                    <div className="number">04</div>
                </div>
            </div>
        </div>
    </div>
</section>
{/* <!-- Work Process Area End --> */}

{/* <!-- Build Area --> */}
<div className="build-area pt-100 pb-70">
    <div className="container">
        <div className="row align-items-center">

        </div>

        <div className="build-play-img pt-45 d-flex align-items-center skill_bg">
            <form className="w-100 p-3 text-light" onSubmit={handleFormSubmit}>
                <div className="row">
                    <div className="col-lg-8 col-md-8">
                        <div className="build-content">
                            <div className="section-title">
                                <span className="text-white">Get a Free Website Audit</span>
                                <h2 className="text-primary">Let’s Grow Your Business Online</h2>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="form-group">
                            <label>Your Name <span>*</span></label>
                            <input type="text" name="name" className="form-control" required placeholder="Enter your name" />
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="form-group">
                            <label>Your Email <span>*</span></label>
                            <input type="email" name="email" className="form-control" required placeholder="Enter your email" />
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="form-group">
                            <label>Phone Number <span>*</span></label>
                            <input type="text" name="phone_number" required className="form-control" placeholder="Enter your phone number" />
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="form-group">
                            <label>Your Requirement <span>*</span></label>
                            <input type="text" name="msg_subject" className="form-control" required placeholder="Website / App / Redesign" />
                        </div>
                    </div>

                    <div className="col-lg-12 col-md-12">
                        <div className="form-group">
                            <label>Your Message <span>*</span></label>
                            <textarea name="message" className="form-control" cols="30" rows="4" required placeholder="Tell me about your project or website"></textarea>
                        </div>
                    </div>

                    <div className="col-lg-12 mt-5 col-md-12 d-flex justify-content-center phone_mt_none">
                        <div className="build-btn-area text-center">
                            <button type="submit" className="default-btn btn-bg-two border-radius-50" disabled={isSending}>
                                {isSending ? "Sending..." : "Get Free Audit"} <i className='bx bx-chevron-right'></i>
                            </button>
                        </div>
                    </div>

                    <div className="col-lg-12 col-md-12 text-center my-2">
                        <div className={`h4 ${result.includes("Success") ? "text-success" : "text-warning"}`}>
                            {result || "I’ll get back to you within 24 hours."}
                        </div>
                    </div>
                </div>
            </form>
        </div>
    </div>
</div>
{/* <!-- Build Area End --> */}
          {/* <!-- Counter Area --> */}
<div className="counter-area pb-70">
    <div className="container">
        <div className="section-title text-center">
            <span className="sp-color2">Our Achievements</span>
            <h2>Helping Businesses Build a Strong Online Presence</h2>
            <p>
                With 2+ years of experience in web development, Bee Stack has worked on multiple projects delivering
                fast, responsive, and user-focused websites. Our work is focused on quality, performance, and real results.
            </p>
        </div>
        <div className="row pt-45">
            <div className="col-lg-3 col-6 col-md-3">
                <div className="counter-another-content">
                    <i className="flaticon-web-development"></i>
                    <h3>20+</h3>
                    <span>Websites Built</span>
                </div>
            </div>

            <div className="col-lg-3 col-6 col-md-3">
                <div className="counter-another-content">
                    <i className="flaticon-consulting-1"></i>
                    <h3>15+</h3>
                    <span>Clients Served</span>
                </div>
            </div>

            <div className="col-lg-3 col-6 col-md-3">
                <div className="counter-another-content">
                    <i className="flaticon-startup"></i>
                    <h3>18+</h3>
                    <span>Projects Launched</span>
                </div>
            </div>

            <div className="col-lg-3 col-6 col-md-3">
                <div className="counter-another-content">
                    <i className="flaticon-tick"></i>
                    <h3>100%</h3>
                    <span>Client Satisfaction</span>
                </div>
            </div>
        </div>
    </div>

    <div className="counter-shape">
        <div className="shape1">
            <img src="/images/shape/shape1.png" alt="Images" />
        </div>
        <div className="shape2">
            <img src="/images/shape/shape2.png" alt="Images" />
        </div>
    </div>
</div>
{/* <!-- Counter Area End --> */}


        {/* <!-- Call Area --> */}
<div className="call-us-area">
    <div className="container">
        <div className="row align-items-center">
            {/* <!-- Contact Info --> */}
            <div className="col-lg-6">
                <div className="call-contact">
                    <h3>Let’s Talk About Your Project</h3>
                    <a href="tel:918882739436" className="call-btn">+91-8882739436</a>
                    <p>
                        Looking to grow your business online? We build fast, high-converting websites that help you get more
                        customers and better results. Let’s discuss your project and find the best solution for your needs.
                    </p>
                    <Link to={'/contact-us'} className="default-btn btn-bg-two border-radius-5">
                        Get Free Consultation
                    </Link>
                </div>
            </div>

            {/* <!-- Image / Design --> */}
            <div className="col-lg-6">
                <div className="call-us-img">
                    <img src="/images/call-us/call-us-img1.png" alt="Contact Image" />
                    <div className="call-shape">
                        <div className="shape1">
                            <img src="/images/call-us/call-shap2.png" alt="Shape" />
                        </div>
                        <div className="shape2 shape2-rs">
                            <img src="/images/call-us/call-shap3.png" alt="Shape" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
{/* <!-- Call Area End --> */}


            {/* <!-- Case Study Area --> */}
            <section className="case-study-area pt-100 pb-70">
                <div className="container text-center">
                    <div className="section-title ">
                        <span className="sp-color2">Portfolio</span>
                        <h2>Check Our Recent Website Projects</h2>
                        <div className="text-center d-flex justify-content-center">

                        <p>At Bee Stack, we build professional websites tailored to client needs. Here are some of our recent
                            works showcasing creativity, functionality, and modern design.</p>
                        </div>
                    </div>

                    {/* <!-- Case Study Grid --> */}
                    <div className="row pt-45 g-4">
                        {/* <!-- Project Item 1 --> */}
                        <div className="col-lg-4 col-md-6">
                            <div className="case-study-item">
                                <a href="/img/portfolio-1.png" data-fancybox="gallery"
                                    data-caption="E-commerce Website - Responsive, SEO-friendly online store.">
                                    <img src="/img/portfolio-1.png" alt="E-commerce Website" />
                                </a>
                                <div className="content">
                                    <h3><a href="/img/portfolio-1.png" data-fancybox="gallery"
                                        data-caption="E-commerce Website - Responsive, SEO-friendly online store.">E-commerce
                                        Website</a></h3>
                                    <ul>
                                       
                                        <li>Dynamic Website</li>
                                      
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* <!-- Project Item 2 --> */}
                        <div className="col-lg-4 col-md-6">
                            <div className="case-study-item">
                                <a href="/img/portfolio-2.png" data-fancybox="gallery"
                                    data-caption="Corporate Website - Modern design with custom CMS.">
                                    <img src="/img/portfolio-2.png" alt="Corporate Website" />
                                </a>
                                <div className="content">
                                    <h3><a href="/img/portfolio-2.png" data-fancybox="gallery"
                                        data-caption="Corporate Website - Modern design with custom CMS.">Trading Website</a></h3>
                                    <ul>
                                        
                                        <li>Web Development</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* <!-- Project Item 3 --> */}
                        <div className="col-lg-4 col-md-6">
                            <div className="case-study-item">
                                <a href="/img/portfolio-3.png" data-fancybox="gallery"
                                    data-caption="Portfolio Website - Creative personal portfolio for designer.">
                                    <img src="/img/portfolio-3.png" alt="Portfolio Website" />
                                </a>
                                <div className="content">
                                    <h3><a href="/img/portfolio-3.png" data-fancybox="gallery"
                                        data-caption="Portfolio Website - Creative personal portfolio for designer.">Digital Marketing
                                        Website</a></h3>
                                    <ul>
                                       
                                        <li>Dynamic Website</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* <!-- Project Item 4 --> */}
                        <div className="col-lg-4 col-md-6">
                            <div className="case-study-item">
                                <a href="/img/portfolio-4.png" data-fancybox="gallery"
                                    data-caption="Restaurant Website - Online menu and reservation system.">
                                    <img src="/img/portfolio-4.png" alt="Restaurant Website" />
                                </a>
                                <div className="content">
                                    <h3><a href="/img/portfolio-4.png" data-fancybox="gallery"
                                        data-caption="Restaurant Website - Online menu and reservation system.">Service
                                        Website</a></h3>
                                    <ul>
                                         
                                        <li>Dynamic Website</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* <!-- Project Item 5 --> */}
                        <div className="col-lg-4 col-md-6">
                            <div className="case-study-item">
                                <a href="/img/portfolio-5.png" data-fancybox="gallery"
                                    data-caption="Blog Website - SEO optimized blog with dynamic CMS.">
                                    <img src="/img/portfolio-5.png" alt="Blog Website" />
                                </a>
                                <div className="content">
                                    <h3><a href="/img/portfolio-5.png" data-fancybox="gallery"
                                        data-caption="Blog Website - SEO optimized blog with dynamic CMS.">Rice Website</a>
                                    </h3>
                                    <ul>
                                        
                                        <li>Dynamic Website</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* <!-- Project Item 6 --> */}
                        <div className="col-lg-4 col-md-6">
                            <div className="case-study-item">
                                <a href="/img/portfolio-6.png" data-fancybox="gallery"
                                    data-caption="Startup Website - Modern responsive landing page design.">
                                    <img src="/img/portfolio-6.png" alt="Startup Website" />
                                </a>
                                <div className="content">
                                    <h3><a href="/img/portfolio-6.png" data-fancybox="gallery"
                                        data-caption="Startup Website - Modern responsive landing page design.">Product
                                        Website</a></h3>
                                    <ul>
                                         
                                        <li>Dynamic Website</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Case Study Area End --> */}



            {/* <!-- Technology Area --> */}
            <section className="technology-area pt-100 pb-70">
                <div className="container">
                    <div className="section-title text-center">
                        <span className="sp-color1">Our Technology Stack</span>
                        <h2>We Use Modern Technologies to Build Robust Websites</h2>
                    </div>

                    <div className="row pt-45">
                        {/* <!-- HTML5 --> */}
                        <div className="col-lg-2 col-6">
                            <div className="technology-card">
                                <i className="fab fa-html5"></i>
                                <h3>HTML5</h3>
                            </div>
                        </div>

                        {/* <!-- CSS3 --> */}
                        <div className="col-lg-2 col-6">
                            <div className="technology-card">
                                <i className="fab fa-css3-alt"></i>
                                <h3>CSS3</h3>
                            </div>
                        </div>

                        {/* <!-- JavaScript --> */}
                        <div className="col-lg-2 col-6">
                            <div className="technology-card">
                                <i className="fab fa-js-square fa-3x"></i>
                                <h3>JavaScript</h3>
                            </div>
                        </div>

                        {/* <!-- Bootstrap --> */}
                        <div className="col-lg-2 col-6">
                            <div className="technology-card">
                                <i className="fab fa-bootstrap fa-3x"></i>
                                <h3>Bootstrap</h3>
                            </div>
                        </div>

                        {/* <!-- PHP --> */}
                        <div className="col-lg-2 col-6">
                            <div className="technology-card">
                                <i className="fab fa-php fa-3x"></i>
                                <h3>PHP</h3>
                            </div>
                        </div>

                        {/* <!-- Laravel --> */}
                        <div className="col-lg-2 col-6">
                            <div className="technology-card">
                                <i className="fas fa-laptop-code fa-3x"></i>
                                <h3>Laravel</h3>
                            </div>
                        </div>
                    </div>
                </div>



               
            </section>
            {/* <!-- Technology Area End --> */}



            {/* <!-- Blog Area --> */}
            <div className="blog-area pt-100 pb-70 d-none">
                <div className="container">
                    <div className="section-title text-center">
                        <span className="sp-color2">Latest Blog</span>
                        <h2>Let’s Check Some Latest Blog</h2>
                    </div>

                    <div className="row pt-45">
                        <div className="col-lg-4 col-md-6">
                            <div className="blog-card">
                                <div className="blog-img">
                                    <a href="javascript:0;">
                                        <img src="/images/blog/blog-img1.jpg" alt="Blog Images" />
                                    </a>
                                    <div className="blog-tag">
                                        <h3>11</h3>
                                        <span>Dec</span>
                                    </div>
                                </div>
                                <div className="content">
                                    <ul>
                                        <li>
                                            <a href="javascript:0;"><i className='bx bxs-user'></i> By Admin</a>
                                        </li>
                                        <li>
                                            <a href="javascript:0;"><i className='bx bx-purchase-tag-alt'></i>Business</a>
                                        </li>
                                    </ul>

                                    <h3>
                                        <a href="javascript:0;">Product Idea Solution for New Generation</a>
                                    </h3>
                                    <p>Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum
                                        auctor, nisi elit consequat ipsum.</p>
                                    <a href="javascript:0;" className="read-btn">Read More <i
                                        className='bx bx-chevron-right'></i></a>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6">
                            <div className="blog-card">
                                <div className="blog-img">
                                    <a href="javascript:0;">
                                        <img src="/images/blog/blog-img2.jpg" alt="Blog Images" />
                                    </a>
                                    <div className="blog-tag">
                                        <h3>14</h3>
                                        <span>Dec</span>
                                    </div>
                                </div>
                                <div className="content">
                                    <ul>
                                        <li>
                                            <a href="javascript:0;"><i className='bx bxs-user'></i> By Admin</a>
                                        </li>
                                        <li>
                                            <a href="javascript:0;"><i className='bx bx-purchase-tag-alt'></i>Invention</a>
                                        </li>
                                    </ul>
                                    <h3>
                                        <a href="javascript:0;">New Device Invention for Digital Platform</a>
                                    </h3>
                                    <p>Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum
                                        auctor, nisi elit consequat ipsum.</p>
                                    <a href="javascript:0;" className="read-btn">Read More <i
                                        className='bx bx-chevron-right'></i></a>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6 offset-lg-0 offset-md-3">
                            <div className="blog-card">
                                <div className="blog-img">
                                    <a href="javascript:0;">
                                        <img src="/images/blog/blog-img3.jpg" alt="Blog Images" />
                                    </a>
                                    <div className="blog-tag">
                                        <h3>17</h3>
                                        <span>Dec</span>
                                    </div>
                                </div>
                                <div className="content">
                                    <ul>
                                        <li>
                                            <a href="javascript:0;"><i className='bx bxs-user'></i> By Admin</a>
                                        </li>
                                        <li>
                                            <a href="javascript:0;"><i className='bx bx-purchase-tag-alt'></i>Achive</a>
                                        </li>
                                    </ul>

                                    <h3>
                                        <a href="javascript:0;">Business Strategy Make His Goal Acheive </a>
                                    </h3>
                                    <p>Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum
                                        auctor, nisi elit consequat ipsum.</p>
                                    <a href="javascript:0;" className="read-btn">Read More <i
                                        className='bx bx-chevron-right'></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Blog Area End --> */}


        </>
    )
}