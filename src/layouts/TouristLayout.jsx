

// //admin


// import React from 'react';
// import { NavLink, Outlet } from 'react-router';

// import { FaHome, FaBoxOpen, FaMoneyCheckAlt, FaUserEdit, FaSearchLocation, FaUserCheck, FaUserClock, FaUserShield, FaMotorcycle, FaTasks, FaCheckCircle, FaWallet } from 'react-icons/fa';
// // import useUserRole from '../hooks/useUserRole';


// const DashboardLayout = () => {

//     // const { role, roleLoading } = useUserRole();
    
//     return (
//         <div className="drawer lg:drawer-open">
//             <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
//             <div className="drawer-content flex flex-col">

//                 {/* Navbar */}
//                 <div className="navbar bg-base-300 w-full lg:hidden">
//                     <div className="flex-none ">
//                         <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
//                             <svg
//                                 xmlns="http://www.w3.org/2000/svg"
//                                 fill="none"
//                                 viewBox="0 0 24 24"
//                                 className="inline-block h-6 w-6 stroke-current"
//                             >
//                                 <path
//                                     strokeLinecap="round"
//                                     strokeLinejoin="round"
//                                     strokeWidth="2"
//                                     d="M4 6h16M4 12h16M4 18h16"
//                                 ></path>
//                             </svg>
//                         </label>
//                     </div>
//                     <div className="mx-2 flex-1 px-2 lg:hidden">TouristDashboard</div>

//                 </div>
//                 {/* Page content here */}
//                 <Outlet></Outlet>
//                 {/* Page content here */}

//             </div>
//             <div className="drawer-side">
//                 <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
//                 <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
//                     {/* Sidebar content here */}
             
//                     <li>
//                         <NavLink to="/dashboard">
//                             <FaHome className="inline-block mr-2" />
//                             Home
//                         </NavLink>
//                     </li>
                   
//                              <li>
//                                 {/* <NavLink to="/dashboard/active-assign"> */}

//                                 <NavLink to="/dashboardTourist/active-assign">
//                                     <FaUserCheck className="inline-block mr-2" />
//                                     Active Assign
//                                 </NavLink>
//                             </li>


//                     {/*  links */}


//                     {/* {!roleLoading && role === 'guide' &&  */}
// z
//                     {/* admin link */}
//                     {/* {!roleLoading && role === 'admin' &&
//                         <>
                           
//                             <li>
//                                 <NavLink to="/dashboard/active-assign">
//                                     <FaUserCheck className="inline-block mr-2" />
//                                     Active Assign
//                                 </NavLink>
//                             </li>
//                             <li>
//                                 <NavLink to="/dashboard/pending-assign">
//                                     <FaUserClock className="inline-block mr-2" />
//                                     Pending Assigned 
//                                 </NavLink>
//                             </li>
//                             <li>
//                                 <NavLink to="/dashboard/makeAdmin">
//                                     <FaUserShield className="inline-block mr-2" />
//                                     Make Admin
//                                 </NavLink>
//                             </li>
//                         </>
//                     } */}



//                 </ul>
//             </div>
//         </div>
//     );
// };

// export default DashboardLayout;





// // import React from 'react';
// // import  { Outlet, NavLink } from 'react-router'

// // import { FaHome, FaBox, FaMoneyCheckAlt, FaSearchLocation, FaUserEdit, FaMotorcycle, FaClock, FaClipboardList, FaCheckCircle, FaMoneyBillWave } from 'react-icons/fa';
// // import useUserRole from '../hooks/useUserRole';



// // const DashboardLayout = () => {

// //   const {role, roleLoading} = useUserRole();


// //     return (

// //         <div>
// //             <div className="drawer lg:drawer-open">
// //   <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
// //   <div className="drawer-content flex flex-col ">
// //     {/* Page content here */}
// //     {/* <label htmlFor="my-drawer-2" className="btn btn-primary drawer-button lg:hidden">
// //       Open drawer
// //     </label> */}

// //     {/* other drawer copy */}
// //  {/* Navbar */}
// //     <div className="navbar bg-base-300 w-full lg:hidden">
// //       <div className="flex-none ">
// //         <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
// //           <svg
// //             xmlns="http://www.w3.org/2000/svg"
// //             fill="none"
// //             viewBox="0 0 24 24"
// //             className="inline-block h-6 w-6 stroke-current"
// //           >
// //             <path
// //               strokeLinecap="round"
// //               strokeLinejoin="round"
// //               strokeWidth="2"
// //               d="M4 6h16M4 12h16M4 18h16"
// //             ></path>
// //           </svg>
// //         </label>
// //       </div>
// //       <div className="mx-2 flex-1 px-2 lg:hidden">Dashboard</div>


// //       {/* <div className="hidden flex-none lg:hidden"> */}
// //         {/* <ul className="menu menu-horizontal">
        
// //           <li><a>Navbar Item 1</a></li>
// //           <li><a>Navbar Item 2</a></li>
// //         </ul> */}
// //       {/* </div> */}


// //     </div>
// //     {/* Page content here */}
// //     {/* Content */}
    
// //     <Outlet></Outlet>

// //   </div>
// //   {/* other drawer copy end */}

// //   </div>
// //   <div className="drawer-side">
// //     <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
// //     <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
// //       {/* Sidebar content here */}
// //     <ProfastLogo></ProfastLogo>

// //       {/* <li><a>Sidebar Item s1</a></li>
// //       <li><a>Sidebar Item s2</a></li> */}
// //       {/* <li><a>Home</a></li>
// //       <li><NavLink to='/dashboard/myParcels'> My Parcels</NavLink></li>
// //       <li><NavLink to='/dashboard/paymentHistory'> Payment History </NavLink></li>
// //       <li><NavLink to='/dashboard/track'> Track a Package </NavLink></li>
// //       <li><NavLink to='/dashboard/profile'> Update Profile </NavLink></li> */}
    
// //     <li>
// //     <NavLink to="/dashboard/home" className="flex items-center gap-2">
// //       <FaHome /> Home
// //     </NavLink>
// //   </li>
// //   <li>
// //     <NavLink to="/dashboard/myParcels" className="flex items-center gap-2">
// //       <FaBox /> My Parcels
// //     </NavLink>
// //   </li>
// //   <li>
// //     <NavLink to="/dashboard/paymentHistory" className="flex items-center gap-2">
// //       <FaMoneyCheckAlt /> Payment History
// //     </NavLink>
// //   </li>
// //   <li>
// //     <NavLink to="/dashboard/track" className="flex items-center gap-2">
// //       <FaSearchLocation /> Track a Package
// //     </NavLink>
// //   </li>
// //   <li>
// //     <NavLink to="/dashboard/profile" className="flex items-center gap-2">
// //       <FaUserEdit /> Update Profile
// //     </NavLink>
// //   </li>

// // {/* rider links */}

// // {!roleLoading && role === 'rider' &&

// //   <> 
// // <li>
// //   <NavLink to="/dashboard/pending-deliveries" className="flex items-center gap-2">
// //     <FaClipboardList /> Pending Deliveries
// //   </NavLink>
// // </li>

// // <li>
// //   <NavLink to="/dashboard/completed-deliveries" className="flex items-center gap-2">
// //     <FaCheckCircle /> Completed Deliveries
// //   </NavLink>
// // </li>
// // <li>
// //   <NavLink to="/dashboard/my-earnings" className="flex items-center gap-2">
// //     <FaMoneyBillWave /> My Earnings
// //   </NavLink>
// // </li>


// //   </>
// // }

// // {/*admin link */}

// // {!roleLoading && role === 'admin' &&

// //   <>
// //     <li>
// //     <NavLink to="/dashboard/assign-rider" className="flex items-center gap-2">
// //       <FaMotorcycle /> Assign Rider
// //     </NavLink>
// //   </li>
// //     <li>
// //     <NavLink to="/dashboard/active-riders" className="flex items-center gap-2">
// //       <FaMotorcycle /> Active Riders
// //     </NavLink>
// //   </li>
// //   <li>
// //     <NavLink to="/dashboard/pending-riders" className="flex items-center gap-2">
// //       <FaClock /> Pending Riders
// //     </NavLink>
// //   </li>
// //   {/* admin routes */}

// // <li>
// //   <NavLink
// //   to="/dashboard/make-admin"
// //   className='inline-block'
// // >
// //   Make Admin
// // </NavLink>

// // </li>

  
// //   </>
// // }

// //     </ul>
// //   </div>
// // </div>


      
// //     );
// // };

// // export default DashboardLayout;


import React from 'react';

const TouristLayout = () => {
    return (
        <div>

           <div className="dashboard-layout" style={{ display: 'flex', minHeight: '100vh' }}>
    <Sidebar />
    <main style={{ flex: 1, padding: '2rem' }}>
      <Outlet />
      <Footer />
    </main>
  </div>


        </div>
    );
};

export default TouristLayout;