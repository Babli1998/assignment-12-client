
import React from 'react';
import { Navigate, useLocation} from 'react-router';
import useAuth from '../hooks/useAuth';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  // const navigate = useNavigate();

  console.log(location);

  if (loading) {
    return (
      <span>
        <span className="loading loading-spinner text-primary"></span>
        <span className="loading loading-spinner text-secondary"></span>
        <span className="loading loading-spinner text-accent"></span>
        <span className="loading loading-spinner text-neutral"></span>
        <span className="loading loading-spinner text-info"></span>
        <span className="loading loading-spinner text-success"></span>
        <span className="loading loading-spinner text-warning"></span>
        <span className="loading loading-spinner text-error"></span>
      </span>
    );
  }

  if (!user) {
    return <Navigate state={{ from: location.pathname }} to="/login" />;
  }

  return children;
};

export default PrivateRoute;


//thik double
// import React from 'react';
// import { Navigate, useLocation} from 'react-router';
// import useAuth from '../hooks/useAuth';

// const PrivateRoute = ({ children }) => {
//   const { user, loading } = useAuth();
//   const location = useLocation();
//   // const navigate = useNavigate();

//   console.log(location);

//   if (loading) {
//     return (
//       <span>
//         <span className="loading loading-spinner text-primary"></span>
//         <span className="loading loading-spinner text-secondary"></span>
//         <span className="loading loading-spinner text-accent"></span>
//         <span className="loading loading-spinner text-neutral"></span>
//         <span className="loading loading-spinner text-info"></span>
//         <span className="loading loading-spinner text-success"></span>
//         <span className="loading loading-spinner text-warning"></span>
//         <span className="loading loading-spinner text-error"></span>
//       </span>
//     );
//   }

//   if (!user) {
//     return <Navigate state={{ from: location.pathname }} to="/login" />;
//   }

//   return children;
// };

// export default PrivateRoute;



// import React from 'react';

// import { Navigate, useLocation } from 'react-router'
// import useAuth from '../hooks/useAuth';


// const PrivateRoute = ({children}) => {

//     const {user, loading} = useAuth();

//     // redirect
//     const location = useLocation();
  
//     console.log(location)


//     if (loading) {

//         return  <span><span className="loading loading-spinner text-primary"></span>
// <span className="loading loading-spinner text-secondary"></span>
// <span className="loading loading-spinner text-accent"></span>
// <span className="loading loading-spinner text-neutral"></span>
// <span className="loading loading-spinner text-info"></span>
// <span className="loading loading-spinner text-success"></span>
// <span className="loading loading-spinner text-warning"></span>
// <span className="loading loading-spinner text-error"></span></span>
//     }

//     if(!user){
//         <Navigate state={{from: location.pathname}} to="/login"></Navigate>
//     }
//     return children;
// };

// export default PrivateRoute;