import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router";


export default function EditBlog() {

  const { slug } = useParams();
  const nevigate = useNavigate();
  const [newimage,SetnewImage]=useState(null);

  const [editData, SetEditData] = useState({
    'title': '',
    'slug': '',
    'description': '',
  });
 


  const [url, Seturl] = useState("");

  function setFun(data) {
    SetEditData(
      {
        ...editData,
        [data.target.name]: data.target.value
      }
    )
  }



  async function ShowEditData() {

    let data_fetch = await fetch(`http://127.0.0.1:8000/api/show-with-slug/${slug}`);
    let json_result = await data_fetch.json();

    SetEditData(json_result.data[0]);
    Seturl(json_result.url);
    //  console.log(editData);
  }



  async function UpdateFunction(e) {
    e.preventDefault();
  let token_key=JSON.parse(localStorage.getItem('adminInfo'));
    let FormBoxData = new FormData();
    FormBoxData.append('title', editData.title);
    FormBoxData.append('slug', editData.slug);
    FormBoxData.append('description', editData.description);

    FormBoxData.append('old_image', editData.image);
    if (newimage!==null) {
      FormBoxData.append('image',newimage);   
    }
    let url = `http://127.0.0.1:8000/api/posts-update/${editData.id}`;

    let response = await fetch(url, {
      method: 'post',
      body: FormBoxData,
      headers:{
        'Accept':'application/json',
        'Authorization':`Bearer ${token_key.token}`
      }
    });

    let data = await response.json();
    console.log(data);
    if (data.status == true) {
      alert(data.message);
      nevigate('/admin/blog-list');
    }else if (data.message) {
      alert(data.message)
    }
  }


  
  useEffect(() => {
    ShowEditData();
  }, []);


  return (
    <>
      <div className="container">
        <form className="mt-5" encType="multipart/form-data" method="post" onSubmit={UpdateFunction}>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">Enter Title</label>
            <input type="text" value={editData.title} name="title" onChange={(event) => setFun(event)} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">Enter Slug</label>
            <input type="text" value={editData.slug} name="slug" onChange={(event) => setFun(event)} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">Enter Description</label>
            <textarea value={editData.description} name="description" className="form-control" onChange={(event) => setFun(event)} id=""></textarea>
          </div>
          <div className="mb-3">
            <img src={`${url}/${editData.image}`} width={300} alt="" /><br />
            <label htmlFor="exampleInputEmail1" className="form-label">Image</label>
            <input type="hidden" value={editData.image} name="old_image" />
            <input type="file" name="image" onChange={(event)=>SetnewImage(event.target.files[0])} className="form-control" id="" />
          </div>

          <button type="submit" className="btn btn-primary">Submit</button>
        </form>
      </div>
    </>
  )
}