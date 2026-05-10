import React, { useState } from 'react';

export default function ContactPage() {
    const [result, setResult] = useState("");
    const [status, setStatus] = useState("idle"); // idle, sending, success, error

    const onSubmit = async (event) => {
        event.preventDefault();
        setStatus("sending");
        setResult("Sending Message...");

        const formData = new FormData(event.target);

        // This key will ensure it goes to your email
        formData.append("access_key", "39ca3fca-3149-4879-8c54-315f2ade573f");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setStatus("success");
                setResult("Message Sent Successfully! I will contact you soon.");
                event.target.reset(); // Clear form after success
            } else {
                console.log("Error", data);
                setStatus("error");
                setResult(data.message);
            }
        } catch (error) {
            setStatus("error");
            setResult("Something went wrong. Please try again.");
        }
    };

    return (
        <>
            {/* <!-- Inner Banner --> */}
            <div className="inner-banner">
                <div className="container">
                    <div className="inner-title text-center">
                        <h3>Contact Us</h3>
                        <ul>
                            <li>
                                <a href="/">Home</a>
                            </li>
                            <li>
                                <i className='bx bx-chevrons-right'></i>
                            </li>
                            <li>Contact Us</li>
                        </ul>
                    </div>
                </div>
                <div className="inner-shape">
                    <img src="assets/images/shape/inner-shape.png" alt="BeeStack Shape"/>
                </div>
            </div>
            {/* <!-- Inner Banner End --> */}

            {/* <!-- Contact Form Area --> */}
            <div className="contact-form-area pt-100 pb-70">
                <div className="container">
                    <div className="section-title text-center">
                        <h2>Send Us a Message Below</h2>
                    </div>

                    <div className="row pt-45">
                        <div className="col-lg-4">
                            <div className="contact-info mr-20">
                                <span>Contact Info</span>
                                <h2>Let's Connect With Us</h2>
                                <p>Ready to start your project? Reach out and let's build something great together.</p>
                                <ul>
                                    <li>
                                        <div className="content">
                                            <i className='bx bx-phone-call'></i>
                                            <h3>Phone Number</h3> 
                                            <a href="tel:8882739436">+91 88827 39436</a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="content">
                                            <i className='bx bxs-map'></i>
                                            <h3>Address</h3> 
                                            <span>Delhi, India</span>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="content">
                                            <i className='bx bx-message'></i>
                                            <h3>Contact Info</h3>
                                            <a href="mailto:beestack88@gmail.com">beestack88@gmail.com</a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-lg-8">
                            <div className="contact-form">
                                <form onSubmit={onSubmit}>
                                    <div className="row">
                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label>Your Name <span>*</span></label>
                                                <input type="text" name="name" className="form-control" required placeholder="Name"/>
                                            </div>
                                        </div>
                
                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label>Your Email <span>*</span></label>
                                                <input type="email" name="email" className="form-control" required placeholder="Email"/>
                                            </div>
                                        </div>
                
                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label>Phone Number <span>*</span></label>
                                                <input type="text" name="phone_number" required className="form-control" placeholder="Phone Number"/>
                                            </div>
                                        </div>
                
                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label>Your Subject <span>*</span></label>
                                                <input type="text" name="subject" className="form-control" required placeholder="Your Subject"/>
                                            </div>
                                        </div>
                
                                        <div className="col-lg-12 col-md-12">
                                            <div className="form-group">
                                                <label>Your Message <span>*</span></label>
                                                <textarea name="message" className="form-control" cols="30" rows="8" required placeholder="Your Message"></textarea>
                                            </div>
                                        </div>

                                        <div className="col-lg-12 col-md-12 text-center">
                                            <button 
                                                type="submit" 
                                                className="default-btn btn-bg-two border-radius-50"
                                                disabled={status === "sending"}
                                            >
                                                {status === "sending" ? "Sending..." : "Send Message"} <i className='bx bx-chevron-right'></i>
                                            </button>
                                            
                                            {/* Status Message Display */}
                                            <div className={`mt-3 h3 text-center ${status === "error" ? "text-danger" : "text-success"}`}>
                                                {result}
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* <!-- Map Area --> */}
            <div className="map-area">
                <div className="container-fluid m-0 p-0">
                    <iframe 
                        title="map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224346.32835516133!2d77.20898509999999!3d28.5273522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1775398362528!5m2!1sen!2sin" 
                        style={{ border: 0, width: "100%", height: "450px" }}
                        allowFullScreen="" 
                        loading="lazy"
                    ></iframe>
                </div>
            </div>
        </>
    );
}