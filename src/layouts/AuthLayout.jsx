

import React from 'react';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div>
           <div className=" p-12 bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src="https://i.ibb.co/pBfVjD9z/tr12.jpg"

      // src="https://i.ibb.co/WpjbWC0H/tr4.jpg"
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
    <Outlet></Outlet>
    
     
    </div>
  </div>
</div> 
        </div>
    );
};

export default AuthLayout;












// import React from 'react';
// import { Outlet } from 'react-router';



// const AuthLayout = () => {
//     return (
     
            
//      <div className=" p-12 bg-base-200 min-h-screen">

           
//   <div className="hero-content flex-col lg:flex-row-reverse">
//     <div className='flex-1'>

//      {/* <img
//       src={authImg}
//       className="max-w-sm rounded-lg shadow-2xl"
//     /> */}

//     </div>
   
//     <div className='flex-1'>

//    <Outlet></Outlet>
//     </div>
//   </div>
// </div>



     
//     );
// };

// export default AuthLayout;