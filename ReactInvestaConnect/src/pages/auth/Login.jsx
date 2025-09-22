import { useEffect, useState } from 'react';
import './auth.css'
import { useNavigate, Link } from 'react-router-dom';
import '../../App.css'
import axiosClient from "../../axios-client";
import { UserStateContext } from "../../Context/AuthContext";
import { toast } from '../../services/sweet-alert';

const Login = () => {
  const navigate = useNavigate();
  const { setToken } = UserStateContext();
  const {setUser}   = UserStateContext();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    await axiosClient.post("/login", formData)
      .then(({ data }) => {
        setToken(data.access_token);
        setUser(data.user);
        setErrorMsg('')
        toast('success','Login Successful!');
      })
      .catch((err) => {
        if(err.response){
          setErrorMsg(err.response.data.message)
        }
      })
  }


  useEffect(() => {
      document.title = "InvestaConnect | Login"; // Set dynamic title for Home page
    }, []);
  return (
    <>
       <div className="item-details-page authPage">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-heading">
                <div className="line-dec"></div>
                <h1>Welcome to <em>InvestaConnect</em></h1>
                <h2><em>Sign In </em> to see latest updates.</h2>
              </div>
            </div>
            <div className="col-lg-12">
             
              <form id="contact" onSubmit={handleLogin}>
                <div className="row">
                  {
                    errorMsg !== "" && <p style={{"color":"red"}}>{errorMsg}</p>
                  }
                  <div className="col-lg-6">
                    <fieldset>
                      <label htmlFor="email">Email</label>
                      <input type="email" name="email" id="email" placeholder="Email" autoComplete="on"  required  onChange={(e)=>setFormData((prevState) => ({ ...prevState, email: e.target.value }))}/>
                    </fieldset>
                  </div>
                  <div className="col-lg-6">
                    <fieldset>
                      <label htmlFor="password">Password</label>
                      <input type="password" name="password" id="password" placeholder="Password" autoComplete="on"  required onChange={(e)=>setFormData((prevState) => ({ ...prevState, password: e.target.value }))}/>
                    </fieldset>
                  </div>
                  <div className="col-lg-6">
                    <fieldset className='d-flex align-items-center gap-3'>
                        <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                        <label className="form-check-label m-0" htmlFor="exampleCheck1">Remember Me</label>
                    </fieldset>
                  </div>
                  <div className="col-lg-6 text-end">
                    <Link to={'/forgot'}>Recover Password</Link>
                  </div>
                  <div className="col-lg-6">
                    <fieldset>
                      <button id="form-submit" className="orange-button" type='submit' >Login</button>
                    </fieldset>
                  </div>
                  <div className="col-lg-6">
                    <fieldset>
                      <button id="form-submit" className="orange-button" onClick={()=>navigate('/signup')}>Sign Up</button>
                    </fieldset>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login