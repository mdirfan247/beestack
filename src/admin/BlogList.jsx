import { useEffect, useState } from "react"
import { NavLink } from "react-router";

export default function BlogList() {
  const [blogs, Setblogs] = useState([]);
  const [asset_url, SetassetUrl] = useState("");

  const [isloading, Setisloading] = useState(false);

  async function show_blogs() {
    Setisloading(true);
    let url = "http://127.0.0.1:8000/api/posts";
    let hit_url = await fetch(url);

    let data = await hit_url.json();
    //  console.log(data.data);
    Setblogs(data.data);
    SetassetUrl(data.asset_url);
    Setisloading(false);

  }
  useEffect(() => {
    show_blogs();
  }, []);

  // console.log(blogs);
  // return;

  return (

    <>
      <div className="container">

        <table className="table table-bordered my-5 ">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">title</th>
              <th scope="col">Description</th>
              <th scope="col">Slug</th>
              <th scope="col">Image</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>

            {



              isloading ?  

                <tr>
                <td colSpan={6} className="text-center text-danger fw-bold fs-2">
                Loading...
                </td>
                </tr>
              
                :
                blogs.map((value, index) => (
                  <tr key={value.id}>
                    <th scope="row">{index + 1}</th>
                    <td>{value.title}</td>
                    <td>{value.description}</td>
                    <td>{value.slug}</td>
                    <td><img width="200" src={`${asset_url}/${value.image}`} alt="" /></td>
                    <td>
                    <NavLink to={`/admin/edit-blog/${value.slug}`} className="btn btn-outline-primary">Edit</NavLink>
                      <button type="button" className="btn btn-outline-danger">Delete</button>

                    </td>
                  </tr>
                ))

            }

          </tbody>
        </table>
      </div>

    </>
  )
}