

import React from 'react';
import { Link, NavLink } from 'react-router';
import useAuth from '../../../hooks/useAuth';


const Navbar = () => {
    const { user, logOut } = useAuth();

    console.log(user)

    const handleLogOut = () => {
        logOut()
            .then(result => { console.log(result) })
            .catch(error => console.log(error))
    }

    const navItems = <>

        <li><NavLink to="/">Home</NavLink></li>

        <li><NavLink to="/pakage-details">Package Details Page  </NavLink></li>
     

         {
            user && <>
                <li><NavLink to="/dashboard">Dashboard</NavLink></li>
            </>
        }
    
        {
            user && <>
                {/* <li><NavLink to="/dashboard">Dashboard</NavLink></li> */}
                {/* <li><NavLink to="/dashboardTourist">Tourist Dashboard Page</NavLink></li> */}


                <li><NavLink to="/TouristDashBoard">Tourist Dashboard </NavLink></li>
            </>
        }

        {
            user && <>
                 {/* <li><NavLink to="/dashboardGuide">Tour Guide Dashboard Page</NavLink></li>  */}
             


                <li><NavLink to="/TourGuideDashPage">Tour Guide Dashboard </NavLink></li>
            </>
        }
      

        {/* {
            user && <>
                <li><NavLink to="/dashboard">Dashboard</NavLink></li>
            </>
        } */}

          <li><NavLink to="/be-guide">Be a Guide</NavLink></li>
             <li><NavLink to="/community"> Community Page  </NavLink></li>
                <li><NavLink to="/all-trips"> All Trips Page  </NavLink></li>
          <li><NavLink to="/guide">Tour Guide Profile Page</NavLink></li>
          {/* <li><NavLink to="/about-nav">About Us</NavLink></li> */}
          <li><NavLink to="/about">About Me</NavLink></li>

{
!user && <>


   <li><NavLink to="/login">Login</NavLink></li>
 <li><NavLink to="/register">Register</NavLink></li>

</>

}


        {/* <li><NavLink to="/">a</NavLink></li>
        <li><NavLink to="/">b</NavLink></li> */}
    </>


    return (

//    <div className="navbar bg-base-100 shadow-sm">


    //   <div className="navbar bg-lime-400 shadow-sm text-xl font-bold text-black"> 
    <div className="navbar bg-lime-400 shadow-sm text-xl font-bold  text-black-800">  

      {/* <div className="navbar bg-gray-100 shadow-sm text-xl font-bold  text-cyan-600">  */}
            
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {navItems}
                    </ul>
                </div>


         

 <a className="btn btn-ghost text-xl">  
      <img className='rounded-full h-15 w-15' src="https://i.ibb.co/bM62TzLp/str5.jpg" alt="" />
          <span className='text-pink-700'>Tou</span><span className='text-pink-600'>R</span>
      </a>

            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {navItems}
                </ul>
            </div>
            <div className="navbar-end">
                {user ?
                    <button onClick={handleLogOut} className='btn btn-active text-black'>Log Out</button>
                    :
                    <Link to="/login" className='btn btn-active  text-black'>Login</Link>}
            </div>

{/*  */}

 {/* //add mine  daisy*/}




<div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"

            src= {user?.photoURL}/>

        </div>
      </div>


      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <a className="justify-between">
 
             <Link to=''></Link>

            Profile
            {/* <span className="badge">New</span> */}
          </a>
        </li>
        <li><a><li><NavLink to="/dashboard">Dashboard</NavLink></li></a></li>
        {/* <li><a>Logout</a>  */}

        <li><a><button onClick={handleLogOut} >Logout</button></a> 

         <ul>
          <li> <a>{user?.displayName} name</a></li>
          <li>  <a> {user?.email} email </a> </li>

          {/* <li>  <a>  email </a> </li>
          <li>  <a>email </a> </li> */}

        </ul>
        </li>

      </ul>
    </div>


 {/* //end */}
  

        </div>
    );
};

export default Navbar;










// import React from 'react';
// import { Link, NavLink } from 'react-router';
// import useAuth from '../../../hooks/useAuth';




// const Navbar = () => {

//   // const {user} = useAuth()
//   const {user,  logOut} = useAuth()
// // // logout
// const handleLogOut = () => {

//    logOut()
//    .then(result => { console.log(result) })
//    .catch(error =>  console.lo(error)  )
  
// }



// const navItems = <>
 
//  <li><NavLink to="/">Home</NavLink></li>
 
// {/* {
//   user && <>

//   <li><NavLink to="/dashboard">Dashboard</NavLink></li>

//   </>
// } */}

 
//  <li><NavLink to="/"></NavLink></li>
//  <li><NavLink to="/"></NavLink></li>
//  <li><NavLink to="/"></NavLink></li>
//  <li><NavLink to="/"></NavLink></li>

//  <li><NavLink to="/">About Us</NavLink></li>

//   <li><NavLink to="/login">Login</NavLink></li>
//  <li><NavLink to="/register">Register</NavLink></li>


//  <li><NavLink></NavLink></li>
 

// </>

//     return (
//         <div>
            
//             {/* <div className=" navbar font-bold bg-cyan-400 text-blue-100 text-5xl shadow-sm   sticky "> */}

//             <div className="navbar bg-base-100 shadow-sm">

//        <div className="navbar-start">
//     <div className="dropdown">
//       <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
//       </div>
//       <ul
//         tabIndex={0}
//         className="menu menu-sm dropdown-content bg-base-100  rounded-box z-1 mt-3 w-52 p-2 shadow">

   
//         {/* <li><a>Item 1</a></li> */}
//         {/* <li>
//           <a>Parent</a>
//           <ul className="p-2">
//             <li><a>Submenu 1</a></li>
//             <li><a>Submenu 2</a></li>
//           </ul>
//         </li> */}
//         {/* <li><a>Item 3</a></li> */}
//         {navItems}

//       </ul>
//     </div>
//     <span className='btn btn-ghost text-xl '>Tour</span>
   
//   </div>
//   <div className="navbar-center hidden lg:flex">
//     <ul className="menu menu-horizontal px-1">
//       {/* <li><a>Item 1</a></li>
//       <li>

//         <details>
//           <summary>Parent</summary>
//           <ul className="p-2">
//             <li><a>Submenu 1</a></li>
//             <li><a>Submenu 2</a></li>
//           </ul>
//         </details>
//       </li>
//       <li><a>Item 3</a></li> */}

//       {navItems}
//     </ul>
//   </div>


//   <div className="navbar-end">

//       {
//       user? 
//       <button onClick={handleLogOut} className='btn btn-primary'>LogOut</button>
//         :
//        <Link to='/login' className='btn btn-primary  text-black'>Login</Link>   
        
//        }

//     {/* <a className="btn">Button</a> */}

//   </div>


//   {/* //add mine  daisy*/}

//      {/* {
//       user? 
//       <button onClick={handleLogOut} className='btn btn-primary'>LogOut</button>
//         :
//        <Link to='/login' className='btn btn-primary  text-black'>Login</Link>   
//      } */}



// <div className="dropdown dropdown-end">
//       <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
//         <div className="w-10 rounded-full">
//           <img
//             alt="Tailwind CSS Navbar component"
//             // src= {user.image}/>
//             srv=''/>
//         </div>
//       </div>


//       <ul
//         tabIndex={0}
//         className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
//         <li>
//           <a className="justify-between">
//             Profile
//             <span className="badge">New</span>
//           </a>
//         </li>
//         <li><a>Settings</a></li>
//         <li><a>Logout
//           </a> 

//          <ul>
//           <li> <a>{user?.displayName} name</a></li>
//           <li>  <a> {user?.email} email </a> </li>

//         </ul>
//         </li>

//       </ul>
//     </div>


// {/* //end */}
  
// </div>

//         </div>
//     );
// };

// export default Navbar;







// import React from 'react';
// import { Link, NavLink } from 'react-router';
// import useAuth from '../../../hooks/useAuth';




// const Navbar = () => {

//   // const {user} = useAuth()
//   const {user,  logOut} = useAuth()
// // // logout
// const handleLogOut = () => {

//    logOut()
//    .then(result => { console.log(result) })
//    .catch(error =>  console.lo(error)  )
  
// }



// const navItems = <>
 
//  <li><NavLink to="/">Home</NavLink></li>
 
// {/* {
//   user && <>

//   <li><NavLink to="/dashboard">Dashboard</NavLink></li>

//   </>
// } */}

 
//  <li><NavLink to="/"></NavLink></li>
//  <li><NavLink to="/"></NavLink></li>
//  <li><NavLink to="/"></NavLink></li>
//  <li><NavLink to="/"></NavLink></li>

//  <li><NavLink to="/">About Us</NavLink></li>

//   <li><NavLink to="/login">Login</NavLink></li>
//  <li><NavLink to="/register">Register</NavLink></li>


//  <li><NavLink></NavLink></li>
 

// </>

//     return (
//         <div>
            
//             <div className=" navbar font-bold bg-cyan-700 text-blue-100 text-5xl shadow-sm   sticky ">

//             {/* <div className=" navbar bg-emerald-600 text-white shadow-sm   sticky "> */}
//             {/* <div className="navbar bg-base-100 shadow-sm"> */}

//        <div className="navbar-start">
//     <div className="dropdown">
//       <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
//       </div>
//       <ul
//         tabIndex={0}
//         className="menu menu-sm dropdown-content bg-base-100  rounded-box z-1 mt-3 w-52 p-2 shadow">

//          {navItems}

//       </ul>
//     </div>
//     <span className='btn btn-ghost text-xl '>Tour</span>
   
//   </div>
//   <div className="navbar-center hidden lg:flex">
//     <ul className="menu menu-horizontal px-1">

//       {navItems}

//     </ul>
//   </div>


//   <div className="navbar-end">

//       {
//       user? 
//       <button onClick={handleLogOut} className='btn btn-primary'>LogOut</button>
//         :
//        <Link to='/login' className='btn btn-primary  text-black'>Login</Link>   
        
//        }

//     {/* <a className="btn">Button</a> */}

//   </div>


// </div>

//         </div>
//     );
// };

// export default Navbar;






