import { useActionState, useState } from "react";

function AddBlogs() {
 

   async function HandelSubmit(prevData,formData) {
      let token_key=JSON.parse(localStorage.getItem('adminInfo'));
      
    let AddBlog= await fetch(
      'http://127.0.0.1:8000/api/posts',{
        method:'post',
        headers:{
          'Accept':"application/json",
          'Authorization':`Bearer ${token_key.token}`
        },
        body:formData
      }
    );

    let response=await AddBlog.json();
    
   if (response.status==true) {
    alert("added")   
    
  }else if(response.errors){
    console.log(response.errors[0]);
    
  alert(response.errors[0]);  
  } else{
 
  alert(response.message); 
   }
    
    }
      
 

    const [formdata,action,pending]=useActionState(HandelSubmit,null);
 

    return(
        <>
          <div className="container">
        <form className="mt-5"  action={action}>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">Enter Title</label>
            <input type="text"  name="title"  className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">Enter Slug</label>
            <input type="text"   name="slug"  className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">Enter Description</label>
            <textarea   name="description" className="form-control"  id=""></textarea>
          </div>
          <div className="mb-3">
           
            <label htmlFor="exampleInputEmail1" className="form-label">Image</label>
           
            <input type="file" name="image"   className="form-control" id="" />
          </div>

          <button type="submit" className="btn btn-primary">Submit</button>
          {
            // err
          }
        </form>
      </div>
        </>
    )
}


export default AddBlogs;