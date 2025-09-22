import { useState, useEffect } from 'react';
import './auth.css';
import { Link, useNavigate } from 'react-router-dom';
import '../../App.css';
import axiosClient from '../../axios-client';
import { UserStateContext } from '../../Context/AuthContext';

const SignUp = () => {
  const navigate = useNavigate();
  useEffect(() => {
    document.title = "InvestaConnect | SignUp"; // Set dynamic title for SignUp page
  }, []);

  return (
    <>
      <div className="item-details-page authPage ">
        <div className="container">
          <div className="row justify-content-center mb-4">
            <div className="col-lg-12">
              <div className="section-heading">
                <div className="line-dec"></div>
                <h1>Welcome to <em>InvestaConnect</em></h1>
                <h2><em>Sign Up</em> to see latest updates.</h2>
              </div>
            </div>
            <div className="col-lg-6 mb-4">
              <div className="button-box">
                
                <fieldset className="text-center">
                  <button id="form-submit" className="custom-button" type="submit" onClick={() => navigate('/signup/investor')}>Sign Up As Investor</button>
                </fieldset>
                <fieldset className="text-center mt-4">
                  <button id="form-submit" className="custom-button" type="button" onClick={() => navigate('/signup/creator')}>Sign Up As Creator</button>
                </fieldset>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SignUp;
