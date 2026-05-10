import { useEffect, useState } from "react";
import { NavLink } from "react-router";

export default function BlogsPage() {

    const [MyResponse,SetResponse]=useState([]);
    const [Imageurl,SetImageUrl]=useState();
   async function ShowBlogs() {
            let url='http://127.0.0.1:8000/api/posts';
            let datas= await fetch(url);
            let response= await datas.json();
           SetResponse(response.data);

           SetImageUrl(response.asset_url);
           console.log(response);
           
           
           
 

    }
        useEffect(()=>{
           ShowBlogs();
        },[]);

    return(
        <>
            

            
        {/* <!-- Inner Banner --> */}
        <div className="inner-banner">
            <div className="container">
                <div className="inner-title text-center">
                    <h3>Blog Style Two</h3>
                    <ul>
                        <li>
                            <a href="index.html">Home</a>
                        </li>
                        <li>
                            <i className='bx bx-chevrons-right'></i>
                        </li>
                        <li>Blog Style Two</li>
                    </ul>
                </div>
            </div>
            <div className="inner-shape">
                <img src="assets/images/shape/inner-shape.png" alt="Images"/>
            </div>
        </div>
        {/* <!-- Inner Banner End --> */}

        {/* <!-- Blog Area --> */}
        <div className="blog-area pt-100 pb-70">
            <div className="container">
                <div className="section-title text-center">
                    <span className="sp-color2">Latest Blog</span>
                    <h2>Let’s Check Some Latest Blog</h2>
                </div>

                <div className="row pt-45">
                    {MyResponse.map((blog_Data,index)=>(


                    <div className="col-lg-4 col-md-6" key={index}>
                        <div className="blog-card">
                            <div className="blog-img">
                                <a href="blog-details.html">
                                    <img src={Imageurl+'/'+blog_Data.image} alt="Blog Images"/>
                                </a>
                                <div className="blog-tag">
                                    <h3>11</h3>
                                    <span>Dec</span>
                                </div>
                            </div>
                            <div className="content">
                                <ul>
                                    <li>
                                        <a href="index.html"><i className='bx bxs-user'></i> By Admin</a>
                                    </li>
                                    <li>
                                        <a href="index.html"><i className='bx bx-purchase-tag-alt'></i>{blog_Data.category_id}</a>
                                    </li>
                                </ul>
                                <h3>
                                    <NavLink to={`/blog-details/${blog_Data.slug}`}>{blog_Data.title}</NavLink>
                                </h3>
                                <p>{blog_Data.title}</p>
                            </div>
                        </div>
                    </div>
                    ))} 
 
                </div>
            </div>
        </div>
        {/* <!-- Blog Area End --> */}

        </>
    )
}