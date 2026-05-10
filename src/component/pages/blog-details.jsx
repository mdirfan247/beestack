import { useEffect, useState } from "react";
import { useParams } from "react-router";


function BlogDetails() {
const { slug } = useParams();
const [single_data, SetSingle] = useState([]);


    let url = "http://127.0.0.1:8000/api/show-with-slug/" + slug



    const ShowDetails = async () => {
        let response = await fetch(url);
        let data = await response.json();
        SetSingle(data.data[0]);
 
        

    }

    useEffect(() => {
        ShowDetails();
    }, [])




    return (
        <>



            {/* // <!-- Inner Banner --> */}
            <div className="inner-banner">
                <div className="container">
                    <div className="inner-title text-center">
                        <h3>Blog Details </h3>
                        <ul>
                            <li>
                                <a href="index.html">Home</a>
                            </li>
                            <li>
                                <i className='bx bx-chevrons-right'></i>
                            </li>
                            <li>Blog Details</li>
                        </ul>
                    </div>
                </div>
                <div className="inner-shape">
                    <img src="assets/images/shape/inner-shape.png" alt="Images" />
                </div>
            </div>
            {/* <!-- Inner Banner End --> */}

            {/* <!-- Blog Details Area --> */}
            <div className="blog-details-area pt-100 pb-70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="blog-article">
                                <div className="blog-article-img">
                                    <img src={`//127.0.0.1:8000/storage/${single_data.image}`} alt="Images" />
                                    <div className="blog-article-tag">
                                        <h3>04</h3>
                                        <span>Nov</span>
                                    </div>
                                </div>

                                <div className="blog-article-title">
                                    <ul>
                                        <li><i className='bx bxs-user'></i> By Admin</li>
                                        <li><i className='bx bx-show-alt'></i>322 View</li>
                                        <li><i className='bx bxs-conversation'></i>2 Comments</li>
                                    </ul>
                                    <h2>{single_data.title}</h2>
                                </div>

                                <div className="article-content">
                                     {single_data.description}
                                </div>

                                <div className="blog-article-share">
                                    <div className="row align-items-center">
                                        <div className="col-lg-7 col-sm-7 col-md-7">
                                            <div className="blog-tag">
                                                <ul>
                                                    <li><i className='bx bx-purchase-tag-alt'></i> Tags:</li>
                                                    <li><a href="blog-details.html">Android</a></li>
                                                    <li><a href="blog-details.html">Creative</a></li>
                                                    <li><a href="blog-details.html">App</a></li>
                                                </ul>
                                            </div>
                                        </div>

                                        <div className="col-lg-5 col-sm-5 col-md-5">
                                            <ul className="social-icon">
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

                                <div className="comments-wrap">
                                    <div className="comment-title">
                                        <h3 className="title">Comments (02)</h3>
                                    </div>

                                    <ul className="comment-list">


                                        <li>
                                            <img src="assets/images/blog/blog-profile1.png" alt="Image" />
                                            <h3>Medison Decros</h3>
                                            <span>On September 18, 2024 at 4.30 pm</span>
                                            <p>
                                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                                Aenean massa. cu sociis natoque penatibus et magnis dis parturient montes, nascetur ridicule
                                                us mus. Donec quam felis, ultricies ne, pellentesque.
                                            </p>
                                            <a href="blog-details.html"> Reply</a>
                                        </li>

                                        <li>
                                            <img src="assets/images/blog/blog-profile2.png" alt="Image" />
                                            <h3>Jekson Albin</h3>
                                            <span>On September 18, 2024 at 4.30 pm</span>
                                            <p>
                                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                                Aenean massa. cu sociis natoque penatibus et magnis dis parturient montes, nascetur ridicule
                                                us mus. Donec quam felis, ultricies ne, pellentesque.
                                            </p>
                                            <a href="blog-details.html"> Reply</a>
                                        </li>

                                        <li>
                                            <img src="assets/images/blog/blog-profile3.png" alt="Image" />
                                            <h3>Bentham Debid</h3>
                                            <span>On September 18, 2024 at 4.30 pm</span>
                                            <p>
                                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                                Aenean massa. cu sociis natoque penatibus et magnis dis parturient montes, nascetur ridicule
                                                us mus. Donec quam felis, ultricies ne, pellentesque.
                                            </p>
                                            <a href="blog-details.html">Reply</a>
                                        </li>
                                    </ul>
                                </div>

                                <div className="comments-form">
                                    <h3 className="title">Leave A Comment</h3>
                                    <div className="contact-form">
                                        <form id="contactForm">
                                            <div className="row">
                                                <div className="col-lg-6 col-sm-6">
                                                    <div className="form-group">
                                                        <label>Your Name <span>*</span></label>
                                                        <input type="text" name="name" id="name" className="form-control" required data-error="Please enter your name" placeholder="Your Name" />
                                                    </div>
                                                </div>

                                                <div className="col-lg-6 col-sm-6">
                                                    <div className="form-group">
                                                        <label>Your Email <span>*</span></label>
                                                        <input type="email" name="email" id="email" className="form-control" required data-error="Please enter your email" placeholder="Your Email" />
                                                    </div>
                                                </div>

                                                <div className="col-lg-12 col-sm-12">
                                                    <div className="form-group">
                                                        <label>Your website <span>*</span></label>
                                                        <input type="text" name="websit" className="form-control" required data-error="Your website" placeholder="Your website" />
                                                    </div>
                                                </div>

                                                <div className="col-lg-12 col-md-12">
                                                    <div className="form-group">
                                                        <label>Your website <span>*</span></label>
                                                        <textarea name="message" className="form-control" id="message" cols="30" rows="8" required data-error="Write Your Review" placeholder="Your Review"></textarea>
                                                    </div>
                                                </div>

                                                <div className="col-lg-12 col-md-12">
                                                    <div className="form-group checkbox-option">
                                                        <input type="checkbox" id="chb2" />
                                                        <p>
                                                            Save my name, email, and website in this browser for the next time I comment.
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="col-lg-12 col-md-12">
                                                    <button type="submit" className="default-btn btn-bg-two border-radius-50">
                                                        Post A Comment
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="side-bar-area">
                                <div className="search-widget">
                                    <form className="search-form">
                                        <input type="search" className="form-control" placeholder="Search..." />
                                        <button type="submit">
                                            <i className="bx bx-search"></i>
                                        </button>
                                    </form>
                                </div>

                                <div className="side-bar-widget">
                                    <h3 className="title">Blog Categories</h3>
                                    <div className="side-bar-categories">
                                        <ul>
                                            <li>
                                                <div className="line-circle"></div>
                                                <a href="blog-details.html" target="_blank">IT Services<span>[70]</span></a>
                                            </li>
                                            <li>
                                                <div className="line-circle"></div>
                                                <a href="blog-details.html" target="_blank">Business<span>[24]</span></a>
                                            </li>
                                            <li>
                                                <div className="line-circle"></div>
                                                <a href="blog-details.html" target="_blank">Creative Invention<span>[08]</span></a>
                                            </li>
                                            <li>
                                                <div className="line-circle"></div>
                                                <a href="blog-details.html" target="_blank">Technology <span>[17]</span></a>
                                            </li>
                                            <li>
                                                <div className="line-circle"></div>
                                                <a href="blog-details.html" target="_blank">IT Consulting <span>[20]</span></a>
                                            </li>
                                            <li>
                                                <div className="line-circle"></div>
                                                <a href="blog-details.html" target="_blank">Marketing Growth <span>[13]</span></a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="side-bar-widget">
                                    <h3 className="title">Latest Blog</h3>
                                    <div className="widget-popular-post">
                                        <article className="item">
                                            <a href="blog-details.html" target="_blank" className="thumb">
                                                <span className="full-image cover bg1" role="img"></span>
                                            </a>
                                            <div className="info">
                                                <h4 className="title-text">
                                                    <a href="blog-details.html" target="_blank">
                                                        10 Ways to Get Efficient Result & Benefits
                                                    </a>
                                                </h4>
                                                <p>Nov 05, 2024</p>
                                            </div>
                                        </article>

                                        <article className="item">
                                            <a href="blog-details.html" target="_blank" className="thumb">
                                                <span className="full-image cover bg2" role="img"></span>
                                            </a>
                                            <div className="info">
                                                <h4 className="title-text">
                                                    <a href="blog-details.html" target="_blank">
                                                        New Device Invention for Digital Platform
                                                    </a>
                                                </h4>
                                                <p>13 October, 2024</p>
                                            </div>
                                        </article>

                                        <article className="item">
                                            <a href="blog-details.html" target="_blank" className="thumb">
                                                <span className="full-image cover bg3" role="img"></span>
                                            </a>
                                            <div className="info">
                                                <h4 className="title-text">
                                                    <a href="blog-details.html" target="_blank">
                                                        Idea For New 5 App Design
                                                    </a>
                                                </h4>
                                                <p>17 October, 2024</p>
                                            </div>
                                        </article>

                                        <article className="item">
                                            <a href="blog-details.html" target="_blank" className="thumb">
                                                <span className="full-image cover bg4" role="img"></span>
                                            </a>
                                            <div className="info">
                                                <h4 className="title-text">
                                                    <a href="blog-details.html" target="_blank">
                                                        Product Idea Solution For New Generation
                                                    </a>
                                                </h4>
                                                <p>17 October, 2024</p>
                                            </div>
                                        </article>
                                    </div>
                                </div>

                                <div className="side-bar-widget">
                                    <h3 className="title">Tag Cloud</h3>
                                    <ul className="side-bar-widget-tag">
                                        <li><a href="blog-details.html" target="_blank">Android</a></li>
                                        <li><a href="blog-details.html" target="_blank">Creative</a></li>
                                        <li><a href="blog-details.html" target="_blank">App</a></li>
                                        <li><a href="blog-details.html" target="_blank">IOS</a></li>
                                        <li><a href="blog-details.html" target="_blank">Business</a></li>
                                        <li><a href="blog-details.html" target="_blank">Consulting</a></li>
                                    </ul>
                                </div>

                                <div className="side-bar-widget">
                                    <h3 className="title">Gallery</h3>
                                    <ul className="blog-gallery">
                                        <li>
                                            <a href="https://www.instagram.com/" target="_blank">
                                                <img src="assets/images/blog/blog-small-img1.jpg" alt="image" />
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://www.instagram.com/" target="_blank">
                                                <img src="assets/images/blog/blog-small-img2.jpg" alt="image" />
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://www.instagram.com/" target="_blank">
                                                <img src="assets/images/blog/blog-small-img3.jpg" alt="image" />
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://www.instagram.com/" target="_blank">
                                                <img src="assets/images/blog/blog-small-img4.jpg" alt="image" />
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://www.instagram.com/" target="_blank">
                                                <img src="assets/images/blog/blog-small-img5.jpg" alt="image" />
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://www.instagram.com/" target="_blank">
                                                <img src="assets/images/blog/blog-small-img6.jpg" alt="image" />
                                            </a>
                                        </li>
                                    </ul>
                                </div>

                                <div className="side-bar-widget">
                                    <h3 className="title">Archive</h3>
                                    <div className="side-bar-categories">
                                        <ul>
                                            <li>
                                                <div className="line-circle"></div>
                                                <a href="blog-details.html" target="_blank">Design<span>[70]</span></a>
                                            </li>
                                            <li>
                                                <div className="line-circle"></div>
                                                <a href="blog-details.html" target="_blank">Business<span>[24]</span></a>
                                            </li>
                                            <li>
                                                <div className="line-circle"></div>
                                                <a href="blog-details.html" target="_blank">Development<span>[08]</span></a>
                                            </li>
                                            <li>
                                                <div className="line-circle"></div>
                                                <a href="blog-details.html" target="_blank">Technology <span>[17]</span></a>
                                            </li>
                                            <li>
                                                <div className="line-circle"></div>
                                                <a href="blog-details.html" target="_blank">Startup <span>[20]</span></a>
                                            </li>
                                            <li>
                                                <div className="line-circle"></div>
                                                <a href="blog-details.html" target="_blank">Marketing Growth <span>[13]</span></a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Blog Details Area End --> */}
        </>
    )
}

export default BlogDetails;