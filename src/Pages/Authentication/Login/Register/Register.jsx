

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

import { Link, useLocation, useNavigate } from 'react-router';

import axios from 'axios';
import useAuth from '../../../../hooks/useAuth';
import SocialLogin from '../../SocialLogin/SocialLogin';
import useAxios from '../../../../hooks/useAxios';

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { createUser, updateUserProfile } = useAuth();
    const [profilePic, setProfilePic] = useState('');
    const axiosInstance = useAxios();
    
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from || '/';

    const onSubmit = data => {

        console.log(data);

        createUser(data.email, data.password)
            .then(async (result) => {
                console.log(result.user);

                // update userinfo in the database
                const userInfo = {
                    email: data.email,
                    role: 'user', // default role
                    created_at: new Date().toISOString(),
                    last_log_in: new Date().toISOString()
                }

                const userRes = await axiosInstance.post('/users', userInfo);
                console.log(userRes.data);

                // update user profile in firebase
                const userProfile = {
                    displayName: data.name,
                    photoURL: profilePic
                }
                updateUserProfile(userProfile)
                    .then(() => {
                        console.log('profile name pic updated');
                        navigate(from);
                    })
                    .catch(error => {
                        console.log(error)
                    })

            })
            .catch(error => {
                console.error(error);
            })
    }

    const handleImageUpload = async (e) => {
        const image = e.target.files[0];
        console.log(image)

        const formData = new FormData();
        formData.append('image', image);


        const imagUploadUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`
        const res = await axios.post(imagUploadUrl, formData)

        setProfilePic(res.data.data.url);

    }

    return (

        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
                <h1 className="text-5xl font-bold">Create Account</h1>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="fieldset">


                        {/* name field */}
                        <label className="label">Your Name</label>
                        <input type="text"
                            {...register('name', { required: true })}
                            className="input" placeholder="Your Name" />
                        {
                            errors.email?.type === 'required' && <p className='text-red-500'>Name is required</p>
                        }

                        {/* image field */}
                        <label className="label">Profile</label>
                        <input type="file"
                            onChange={handleImageUpload}
                            className="input" placeholder="Your Profile picture" />

                        {/* email field */}
                        <label className="label">Email</label>
                        <input type="email"
                            {...register('email', { required: true })}
                            className="input" placeholder="Email" />
                        {
                            errors.email?.type === 'required' && <p className='text-red-500'>Email is required</p>
                        }
                        {/* password field*/}
                        <label className="label">Password</label>
                        <input type="password" {...register('password', { required: true, minLength: 6 })} className="input" placeholder="Password" />
                        {
                            errors.password?.type === 'required' && <p className='text-red-500'>Password is required</p>
                        }
                        {
                            errors.password?.type === 'minLength' && <p className='text-red-500'>Password must be 6 characters or longer</p>
                        }

                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn btn-primary text-black mt-4">Register</button>
                    </fieldset>
                    <p><small>Already have an account? <Link className="btn btn-link" to="/login">Login</Link></small></p>
                </form>
                <SocialLogin></SocialLogin>
            </div>
        </div>
    );
};

export default Register;



//thik double
// import React, { useState } from 'react';
// import { useForm } from 'react-hook-form';

// import { Link, useLocation, useNavigate } from 'react-router';

// import axios from 'axios';
// import useAuth from '../../../../hooks/useAuth';
// import SocialLogin from '../../SocialLogin/SocialLogin';
// import useAxios from '../../../../hooks/useAxios';

// const Register = () => {
//     const { register, handleSubmit, formState: { errors } } = useForm();
//     const { createUser, updateUserProfile } = useAuth();
//     const [profilePic, setProfilePic] = useState('');
//     const axiosInstance = useAxios();
//     const location = useLocation();
//     const navigate = useNavigate();
//     const from = location.state?.from || '/';

//     const onSubmit = data => {

//         console.log(data);

//         createUser(data.email, data.password)
//             .then(async (result) => {
//                 console.log(result.user);

//                 // update userinfo in the database
//                 const userInfo = {
//                     email: data.email,
//                     role: 'user', // default role
//                     created_at: new Date().toISOString(),
//                     last_log_in: new Date().toISOString()
//                 }

//                 const userRes = await axiosInstance.post('/users', userInfo);
//                 console.log(userRes.data);

//                 // update user profile in firebase
//                 const userProfile = {
//                     displayName: data.name,
//                     photoURL: profilePic
//                 }
//                 updateUserProfile(userProfile)
//                     .then(() => {
//                         console.log('profile name pic updated');
//                         navigate(from);
//                     })
//                     .catch(error => {
//                         console.log(error)
//                     })

//             })
//             .catch(error => {
//                 console.error(error);
//             })
//     }

//     const handleImageUpload = async (e) => {
//         const image = e.target.files[0];
//         console.log(image)

//         const formData = new FormData();
//         formData.append('image', image);


//         const imagUploadUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`
//         const res = await axios.post(imagUploadUrl, formData)

//         setProfilePic(res.data.data.url);

//     }

//     return (

//         <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
//             <div className="card-body">
//                 <h1 className="text-5xl font-bold">Create Account</h1>
//                 <form onSubmit={handleSubmit(onSubmit)}>
//                     <fieldset className="fieldset">
//                         {/* name field */}
//                         <label className="label">Your Name</label>
//                         <input type="text"
//                             {...register('name', { required: true })}
//                             className="input" placeholder="Your Name" />
//                         {
//                             errors.email?.type === 'required' && <p className='text-red-500'>Name is required</p>
//                         }
//                         {/* name field */}
//                         <label className="label">Your Name</label>
//                         <input type="file"
//                             onChange={handleImageUpload}
//                             className="input" placeholder="Your Profile picture" />

//                         {/* email field */}
//                         <label className="label">Email</label>
//                         <input type="email"
//                             {...register('email', { required: true })}
//                             className="input" placeholder="Email" />
//                         {
//                             errors.email?.type === 'required' && <p className='text-red-500'>Email is required</p>
//                         }
//                         {/* password field*/}
//                         <label className="label">Password</label>
//                         <input type="password" {...register('password', { required: true, minLength: 6 })} className="input" placeholder="Password" />
//                         {
//                             errors.password?.type === 'required' && <p className='text-red-500'>Password is required</p>
//                         }
//                         {
//                             errors.password?.type === 'minLength' && <p className='text-red-500'>Password must be 6 characters or longer</p>
//                         }

//                         <div><a className="link link-hover">Forgot password?</a></div>
//                         <button className="btn btn-primary text-black mt-4">Register</button>
//                     </fieldset>
//                     <p><small>Already have an account? <Link className="btn btn-link" to="/login">Login</Link></small></p>
//                 </form>
//                 <SocialLogin></SocialLogin>
//             </div>
//         </div>
//     );
// };

// export default Register;



// import React, { useState } from 'react';
// import { useForm } from 'react-hook-form';
// import useAuth from '../../../../hooks/useAuth';
// import SocialLogin from '../../SocialLogin/SocialLogin';
// import { Link, useLocation, useNavigate } from 'react-router';
// import axios from 'axios';

// const Register = () => {
//   const { register, handleSubmit, formState: { errors } } = useForm();
 
//    const { createUser, updateUserProfile } = useAuth();
//     const [profilePic, setProfilePic] = useState('');
//     // const axiosInstance = useAxios();
//     const location = useLocation();
//     const navigate = useNavigate();
//     const from = location.state?.from || '/';


//   const onSubmit = data => {
//     console.log(data);
//     createUser(data.email, data.password)
//       .then(result => {
//         console.log(result.user);
//       })
//       .catch(error => {
//         console.error(error);
//       });
         
         

//   };


//    const handleImageUpload = async (e) => {
//         const image = e.target.files[0];
//         console.log(image)

//         const formData = new FormData();
//         formData.append('image', image);


//         const imagUploadUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`
//         const res = await axios.post(imagUploadUrl, formData)

//         setProfilePic(res.data.data.url);

//     }


//   return (
//     <div>
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <div className="hero bg-base-200 min-h-screen">
//           <div className="hero-content flex-col lg:flex-row-reverse">
//             <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
//               <div className="card-body">
//                 <h1 className="text-5xl font-bold">Create An Account!</h1>
//                 <fieldset className="fieldset">

//                   {/* Email */}
//                   <label className="label">Email</label>
//                   <input
//                     type="email"
//                     {...register('email', { required: true })}
//                     className="input"
//                     placeholder="Email"
//                   />
//                   {errors.email?.type === 'required' && (
//                     <p className='text-red-500'>Email is required</p>
//                   )}

//                   {/* Name */}
//                   <label className="label">Name</label>
//                   <input
//                     type="text"
//                     {...register('name', { required: true })}
//                     className="input"
//                     placeholder="Your Name"
//                   />
//                   {errors.name?.type === 'required' && (
//                     <p className='text-red-500'>Name is required</p>
//                   )}

//                        {/* image field */}
//                         <label className="label">Your Name</label>
//                         <input type="file"
//                             onChange={handleImageUpload}
//                             className="input" placeholder="Your Profile picture" />


//                   {/* Password */}
//                   <label className="label">Password</label>
//                   <input
//                     type="password"
//                     {...register('password', { required: true, minLength: 6 })}
//                     className="input"
//                     placeholder="Password"
//                   />
//                   {errors.password?.type === 'required' && (
//                     <p className='text-red-500'>Password is required</p>
//                   )}
//                   {errors.password?.type === 'minLength' && (
//                     <p className='text-red-500'>Password must be at least 6 characters</p>
//                   )}

//                   <div><a className="link link-hover">Forgot password?</a></div>
//                   <button className="btn btn-primary text-black mt-4">Register</button>
//                 </fieldset>

//                 <p className="mt-2">
//                   <small>Already have an account? <Link className='text-blue-600' to="/login">Login</Link></small>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </form>
//       <SocialLogin />
//     </div>
//   );
// };

// export default Register;







// import React from 'react';
// import { useForm } from 'react-hook-form';
// import useAuth from '../../../../hooks/useAuth';
// import SocialLogin from '../../SocialLogin/SocialLogin';
// import { Link } from 'react-router';


// const Register = () => {

// const { register, handleSubmit, formState: {errors} } = useForm();

//   const {createUser } = useAuth();

//     const onSubmit = data =>{
//         console.log(data);
       
//         createUser(data.email, data.password)

//         .then( result => {

//           console.log(result.user);
//         })
//         .catch(error =>{
//             console.log(error)
//         })


//         }


//     return (
//         <div>
            
//  <form onSubmit={handleSubmit(onSubmit)}>

//  <div className="hero bg-base-200 min-h-screen">
//    <div className="hero-content flex-col lg:flex-row-reverse">
   
//     <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
//       <div className="card-body">
//         <h1 className="text-5xl font-bold">Create An Account!</h1>
//         <fieldset className="fieldset">

//             {/* email */}
//            <label className="label">Email</label>
//          <input type="email" {...register('email', {
//             required: true

//           })}
//            className="input" placeholder="Email" />
//            {
//               errors.email?.type === 'required' && <p className='text-red-500'>
//                 Email is required
//               </p>

//            }
//             {/*Name */}
//           <label className="label">Name</label>
//           <input type="text" {...register('name', {
//             required: true

//           })}
//            className="input" placeholder="Your Name" />
//            {
//               errors.text?.type === 'required' && <p className='text-red-500'>
//                 Name is required
//               </p>

//            }
           
//             {/*profile */}
//           {/* <label className="label">Profile Picture</label>
//           <input type="file"

//           onChange={handleImageUpload}
//            className="input" placeholder="Your Profile Picture" />
//            */}

//           {/* password */}

//           <label className="label">Password</label>
//           <input type="password" {...register('password', {
//             required:true, minLength:6
//           })} className="input" placeholder="Password" />
            
//              {
//               errors.password?.type === 'required' && <p className='text-red-500'>
//                 password is required
//               </p>

//            }
//                 {
//                 errors.password?.type === 'minLength' && <p className='bg-red-500'>
//                     Password must be 6 characters or longr 
//                     </p>
//              }
             

//           <div><a className="link link-hover">Forgot password?</a></div>
//           <button className="btn btn-btn-primary text-black mt-4">Register</button>

//         </fieldset>
//         <p><small>Already have an account? <Link className='btn btn-link' to='/login' ></Link>Login </small></p>
  
//       </div>
//     </div>
//   </div>
// </div>

//             </form>
// <SocialLogin></SocialLogin>

//         </div>
//     );
// };

// export default Register;





// // import React from 'react';
// // import {useForm} from 'react-hook-form';
// // import { Link, useLocation, useNavigate } from 'react-router';
// // import useAuth from '../../../../hooks/useAuth';
// // import SocialLogin from '../../SocialLogin/SocialLogin';






// // const Login = () => {

// //      const { register, handleSubmit, formState:{errors} } = useForm();

// //     //    const {signIn} =useAuth();
// //     const location = useLocation()
// //           // console.log(location)
// //     // const navigate = useNavigate();      
// //    const from = location.state?.from || '/';

// //       const onSubmit = data =>{
// //     console.log(data)

// //     // signIn(data.email, data.password)
// //     // .then(result => {
// //     //     console.log(result.user)
// //     //     navigate(from);
// //     // })
// //     // .catch(error => console.log(error)
// //     // )


// //     }

// //     return (
// //         <div>
// //         <form onSubmit={handleSubmit(onSubmit)} >

// //  <h1 className="text-5xl font-bold">Login now!</h1>
// //         <fieldset className="fieldset">

// //          <label className="label">Email</label>
// //           <input type="email" {...register('email')} className="input" placeholder="Email" />


// //           <label className="label">Password</label>
// //           <input type="password" {...register('password', {
          
// //           required: true,
// //           minLength: 6 

// //           })} 
// //           className="input" placeholder="Password" />
// //              {
// //                 errors.password?.type === 'required' && <p className='text-red-500'>
// //                     Password is required
// //                 </p>
// //              }
// //              {
// //                 errors.password?.type === 'minLength' && <p className='bg-red-500'>
// //                     Password must be 6 characters or longer 
// //                     </p>
// //              }



// //           <div><a className="link link-hover">Forgot password?</a></div>

        
// //   <button className="btn btn-neutral mt-4">Login</button>

// //         </fieldset>


// //         {/* <p><small>New to this Website? 
// //             <Link  state={{form}}
    
// //         className='btn btn-link ' to='/register' ></Link> Register </small></p> */}
// //         <p><small>New to this Website? 
// //             <Link  
    
// //         className='btn btn-link ' to='/register' ></Link> Register </small></p>

// // </form>
// // <SocialLogin></SocialLogin>
// //         </div>
// //     );
// // };

// // export default Login;

















// // import React from 'react';
// // import { useForm } from 'react-hook-form'

// // import { useLocation, useNavigate } from 'react-router';

// // import SocialLogin from '../../SocialLogin/SocialLogin';
// // import useAuth from '../../../../hooks/useAuth';

// // const Login = () => {

// //     const { register, handleSubmit, formState:{errors} } = useForm();
    
// //     const {signIn} =useAuth();
// //     const location = useLocation()
// //           // console.log(location)
// //     const navigate = useNavigate();      
// //    const from = location.state?.from || '/'

   


//     // const onSubmit = data =>{
//     // // console.log(data)
//     // signIn(data.email, data.password)
//     // .then(result => {
//     //     console.log(result.user)
//     //     navigate(from);
//     // })
//     // .catch(error => console.log(error)
//     // )


//     // }

// //     return (
          
// //         <div>

// // <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
// //       <div className="card-body">
// //         <h1 className="text-5xl font-bold">please login!</h1>

// // <form onSubmit={handleSubmit(onSubmit)} >

// // <h1 className="text-5xl font-bold">Login now!</h1>
// //         <fieldset className="fieldset">

// //           <label className="label">Email</label>
// //           <input type="email" {...register('email')} className="input" placeholder="Email" />


// //           <label className="label">Password</label>
// //           <input type="password" {...register('password', {
          
// //           required: true,
// //           minLength: 6 

// //           })} 
// //           className="input" placeholder="Password" />
// //              {
// //                 errors.password?.type === 'required' && <p className='text-red-500'>
// //                     Password is required
// //                 </p>
// //              }
// //              {
// //                 errors.password?.type === 'minLength' && <p className='bg-red-500'>
// //                     Password must be 6 characters or longr 
// //                     </p>
// //              }



// //           <div><a className="link link-hover">Forgot password?</a></div>

        
// //   <button className="btn btn-neutral mt-4">Login</button>

// //         </fieldset>


// //         <p><small>New to this Website? 
// //             <link  state={{from}}
        
// //         className='btn btn-link ' to='/register' ></link> Register </small></p>

// // </form>
// // <SocialLogin></SocialLogin>


// //         </div>
// // </div>
// // </div>


// //     );
// // };

// // export default Login;




// // import React, { useState } from 'react';
// // import { useForm } from 'react-hook-form';
// // // import UseAuth from '../../../hook/UseAuth';
// // // import SocialLogin from '../sociallogin/SocialLogin';
// // import axios from 'axios';

// // import { useLocation, useNavigate } from 'react-router';
// // import useAxios from '../../../../hooks/useAxios';
// // import useAuth from '../../../../hooks/useAuth';
// // import SocialLogin from '../../SocialLogin/SocialLogin';

// // const Register = () => {

// //     const { register, handleSubmit, formState: {errors} } = useForm();
     
// //     const { createUser, updateUserProfile } = useAuth();
// //     const [profilePic, setProfilePic] = useState('');
// //     const axiosInstance = useAxios();
// //   //68-2
// //    const location = useLocation();      
// //     const navigate = useNavigate();      
// //    const from = location.state?.from || '/'
// // //end

// //     const onSubmit = data =>{
// //         console.log(data);
       
// //         createUser(data.email, data.password)
// //         .then( async(result) => {

// //           console.log(result.user);


// //           //update user info in the database
// //         //   const userInfo = {
// //         //     email: data.email,
// //         //     role: 'user',  //default role
// //         //     created_at: new Date().toISOString(),
// //         //     last_log_in: new Date().toISOString()

// //         //   }

// //         //   const userRes = await axiosInstance.post('/users', userInfo);
// //         //   console.log(userRes.data);


// //          // update user profile in firebase
// //          const userProfile = {
// //           displayName : data.name,
// //           photoURL: profilePic
// //          }

// //             updateUserProfile(userProfile)
// //             .then(() =>{
// //               console.log('profile pic updated');
// //               //68-2
// //               navigate(from);

// //             })
// //             .catch(error =>{
// //               console.log(error)
// //             })


// //         })
// //         .catch(error => {

// //           console.log(error);
// //         })


// //     }

// //     // profile
// //     const handleImageUpload = async(e) =>{

// //       const image = e.target.files[0];
// //       console.log(image)

// //       const formData = new FormData();
// //       formData.append("image", image);

// //       //imgbb er https theke key copy

// //       const imageUploadUrl = ` https://api.imgbb.com/1/upload?=600&key=${import.meta.env.VITE_image_upload_key}`

// //        const res = await axios.post(imageUploadUrl, formData)
// //       setProfilePic(res.data.data.url);

// //     }



// //     return (
// //         <div>
// //             <form onSubmit={handleSubmit(onSubmit)}>

// // <div className="hero bg-base-200 min-h-screen">
// //   <div className="hero-content flex-col lg:flex-row-reverse">
   
// //     <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
// //       <div className="card-body">
// //         <h1 className="text-5xl font-bold">create  Account!</h1>
// //         <fieldset className="fieldset">

// //             {/* email */}
// //           <label className="label">Email</label>
// //           <input type="email" {...register('email', {
// //             required: true

// //           })}
// //            className="input" placeholder="Email" />
// //            {
// //               errors.email?.type === 'required' && <p className='text-red-500'>
// //                 Email is required
// //               </p>

// //            }
// //             {/*Name */}
// //           <label className="label">Name</label>
// //           <input type="text" {...register('name', {
// //             required: true

// //           })}
// //            className="input" placeholder="Your Name" />
// //            {
// //               errors.text?.type === 'required' && <p className='text-red-500'>
// //                 Name is required
// //               </p>

// //            }
           
// //             {/*profile */}
// //           <label className="label">Profile Picture</label>
// //           <input type="file"

// //           onChange={handleImageUpload}
// //            className="input" placeholder="Your Profile Picture" />
          

// //           {/* password */}

// //           <label className="label">Password</label>
// //           <input type="password" {...register('password', {
// //             required:true, minLength:6
// //           })} className="input" placeholder="Password" />
            
// //              {
// //               errors.password?.type === 'required' && <p className='text-red-500'>
// //                 password is required
// //               </p>

// //            }
// //                 {
// //                 errors.password?.type === 'minLength' && <p className='bg-red-500'>
// //                     Password must be 6 characters or longr 
// //                     </p>
// //              }
             

// //           <div><a className="link link-hover">Forgot password?</a></div>
// //           <button className="btn btn-btn-primary text-black mt-4">Register</button>

// //         </fieldset>
// //         <p><small>Already have an account? <link className='btn btn-link' to='/login' ></link>Login </small></p>
// //       </div>
// //     </div>
// //   </div>
// // </div>

// //             </form>
// // <SocialLogin></SocialLogin>

            
// //         </div>
// //     );
// // };

// // export default Register;



