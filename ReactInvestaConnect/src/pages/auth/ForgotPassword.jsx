import './auth.css'
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const ForgotPassword = () => {
  const navigate = useNavigate();
  useEffect(() => {
    document.title = "InvestaConnect | Forgot"; // Set dynamic title for Home page
  }, []);
  return (
    <>
     <div className="item-details-page authPage">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-heading">
                <div className="line-dec"></div>
                <h1>Lost your Password <em>Password?</em></h1>
                <h2>your <em>your details </em> to recover.</h2>
              </div>
            </div>
            <div className="col-lg-12">
              <form id="contact" action="" method="post">
                <div className="row">
                  <div className="col-lg-12">
                    <fieldset>
                      <label for="email">Email</label>
                      <input type="email" name="email" id="email" placeholder="Email" autocomplete="on" required />
                    </fieldset>
                  </div>
                  <div className="col-lg-6">
                    <fieldset>
                      <button id="form-submit" className="orange-button" onClick={()=>navigate('/update')}>Proceed</button>
                    </fieldset>
                  </div>
                  <div className="col-lg-6">
                    <fieldset>
                      <button id="form-submit" className="orange-button" onClick={()=>navigate('/login')}>Sign In</button>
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

export default ForgotPassword