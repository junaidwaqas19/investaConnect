import { Outlet, Navigate } from 'react-router-dom'

import {UserStateContext} from '../Context/AuthContext'

const AuthLayout = () => {
  const {token} = UserStateContext();
  if(token){
      return <Navigate to="/home" replace/>
  } 
  return (
    <div>
      <Outlet/>
  </div>
  )
}

export default AuthLayout