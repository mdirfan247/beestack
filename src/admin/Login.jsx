import { useState } from "react"
import { useNavigate } from "react-router";

export default function Login() {

  const redirect = useNavigate();

  const [forminput, SetFormInput] = useState({
    'email': '',
    'password': ''
  });

  function SetInput(event) {

    SetFormInput({
      ...forminput,
      [event.target.name]: event.target.value
    });
  }

  async function AttempLogin(e) {
    e.preventDefault();


    let res = await fetch("http://127.0.0.1:8000/api/login", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(forminput)
    });
    let data = await res.json();
    if (data.status == false) {
      alert(data.error)
    } else if (data.errors) {
      let key_Val = Object.keys(data.errors)[0];
      alert(data.errors[key_Val])

    } else {

      let userInfo = {
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        token: data.token
      }

      localStorage.setItem('adminInfo', JSON.stringify(userInfo));
      redirect('/admin/')
    }



  }

  return (
    <>
      <form className="container" method="post" onSubmit={AttempLogin}>
        <div className="mb-3">
          <label for="exampleInputEmail1" className="form-label">Email address</label>
          <input type="email" onChange={(event) => SetInput(event)} name="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
          <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
        </div>
        <div className="mb-3">
          <label for="exampleInputPassword1" className="form-label">Password</label>
          <input type="password" onChange={(event) => SetInput(event)} name="password" className="form-control" id="exampleInputPassword1" />
        </div>

        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
    </>
  )


}