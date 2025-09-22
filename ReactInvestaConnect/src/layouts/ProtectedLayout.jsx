import { Navigate, Outlet } from 'react-router-dom'
import {UserStateContext} from '../Context/AuthContext'


const ProtectedLayout = () => {
  const {token} = UserStateContext();
 
  if(!token){
    return <Navigate to="/login"/>
  }
  return (
    <div>
      <Outlet/>
    </div>
  )
}

export default ProtectedLayout