import './auth.css'
import authbanner from '../../assets/authbanner.avif'
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const UpdatePassword = () => {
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
               <h1>Received the <em>Pin?</em></h1>
               <h2>Enter <em>Pin </em> to update the password.</h2>
             </div>
           </div>
           <div className="col-lg-12">
             <form id="contact" action="" method="post">
               <div className="row">
                 <div className="col-lg-12">
                   <fieldset>
                     <label for="pin">Pin</label>
                     <input type="text" name="pin" id="pin" placeholder="XXXX" autocomplete="on" required />
                   </fieldset>
                 </div>
                 <div className="col-lg-6">
                   <fieldset>
                     <button id="form-submit" className="orange-button" onClick={()=>navigate('/success')}>Proceed</button>
                   </fieldset>
                 </div>
                 <div className="col-lg-6">
                   <fieldset>
                     <button id="form-submit" className="orange-button" onClick={()=>navigate('/forgot')}>Back</button>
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

export default UpdatePassword