import { useState, useEffect } from 'react';
import './auth.css';
import { useNavigate } from 'react-router-dom';
import '../../App.css';
import axiosClient from '../../axios-client';
import { UserStateContext } from '../../Context/AuthContext';

const SignUp = () => {
  const navigate = useNavigate();
  const { setToken } = UserStateContext();
  const [formData, setFormData] = useState({ email: "", name: "", password: "", cpassword: "",user_role:"investor" });
  const [errorMsg, setErrorMsg] = useState('');

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.cpassword) {
      setErrorMsg('Passwords do not match');
      return;
    }
    await axiosClient.post("/register", formData)
      .then(({ data }) => {
        setToken(data.access_token);
        setErrorMsg('');
        navigate('/home'); // Redirect to home page after successful sign up
      })
      .catch((err) => {
        if (err.response) {
          setErrorMsg(err.response.data.message);
        }
      });
  }

  useEffect(() => {
    document.title = "InvestaConnect | SignUp"; // Set dynamic title for SignUp page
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
                <h2><em>Sign Up</em> As Investor to see latest updates.</h2>
              </div>
            </div>
            <div className="col-lg-12">
              <form id="contact" onSubmit={handleSignUp}>
                <div className="row">
                  {errorMsg !== "" && <p style={{ "color": "red" }}>{errorMsg}</p>}
                  <div className="col-lg-6">
                    <fieldset>
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Email"
                        autoComplete="on"
                        required
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </fieldset>
                  </div>
                  <div className="col-lg-6">
                    <fieldset>
                      <label htmlFor="name">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Full Name"
                        autoComplete="on"
                        required
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </fieldset>
                  </div>
                  <div className="col-lg-6">
                    <fieldset>
                      <label htmlFor="password">Password</label>
                      <input
                        type="password"
                        name="password"
                        id="password"
                        placeholder="Password"
                        autoComplete="on"
                        required
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      />
                    </fieldset>
                  </div>
                  <div className="col-lg-6">
                    <fieldset>
                      <label htmlFor="cpassword">Confirm Password</label>
                      <input
                        type="password"
                        name="cpassword"
                        id="cpassword"
                        placeholder="Confirm Password"
                        autoComplete="on"
                        required
                        onChange={(e) => setFormData({ ...formData, cpassword: e.target.value })}
                      />
                    </fieldset>
                  </div>
                  <div className="col-lg-12">
                    <fieldset className='d-flex align-items-center gap-3'>
                      <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                      <label className="form-check-label m-0" htmlFor="exampleCheck1">Accept All Terms & Conditions</label>
                    </fieldset>
                  </div>
                  <div className="col-lg-6">
                    <fieldset>
                      <button id="form-submit" className="orange-button" type="submit">Sign Up</button>
                    </fieldset>
                  </div>
                  <div className="col-lg-6">
                    <fieldset>
                      <button id="form-submit" className="orange-button" type="button" onClick={() => navigate('/login')}>Sign In</button>
                    </fieldset>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SignUp;
