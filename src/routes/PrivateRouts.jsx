import React from "react";

import { Navigate, useLocation} from "react-router";
import useAuth from "../Hooks/useAuth";

const PrivateRouts = ({ children }) => {
  const {user, loading} = useAuth()
  const location = useLocation()
  // const nevigate = useNavigate()
  // console.log(location);
  
  if (loading) {
   return <div><span className="loading loading-spinner text-success"></span></div>;
  }
  if(!user){
   return <Navigate state={location.pathname} to = '/login'></Navigate>
  }
  return children;
};

export default PrivateRouts;
