import './auth.css'
import authbanner from '../../assets/authbanner.avif'
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const UpdatePasswordConfirm = () => {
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
               <h1>Password <em>updated successfully</em></h1>
               <h2>Enter <em>Pin </em> to update the password.</h2>
             </div>
           </div>
           <div className="col-lg-12">
             <form id="contact" action="" method="post">
               <div className="row">
                 <div className="col-lg-12">
                    <p className='text-center'>User@InvestaConnect.com</p>
                 </div>
                 <div className="col-lg-12">
                   <fieldset>
                     <button id="form-submit" className="orange-button" onClick={()=>navigate('/login')}>Back to Sign In</button>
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

export default UpdatePasswordConfirm