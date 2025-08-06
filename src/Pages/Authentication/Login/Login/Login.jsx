


import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';
import useAuth from '../../../../hooks/useAuth';
import SocialLogin from '../../SocialLogin/SocialLogin';


const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { signIn } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from || '/';

    const onSubmit = data => {
        signIn(data.email, data.password)
            .then(result => {
                console.log(result.user);
                navigate(from);
            })
            .catch(error => console.log(error))
    }

    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
                <h1 className="text-5xl font-bold">Please Login</h1>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="fieldset">

                        <label className="label">Email</label>
                        <input
                            type="email"
                            {...register('email')}
                            className="input" placeholder="Email" />


                        <label className="label">Password</label>
                        <input
                            type="password"
                            {...register('password', {
                                required: true,
                                minLength: 6
                            })}
                            className="input" placeholder="Password" />
                        {
                            errors.password?.type === 'required' && <p className='text-red-500'>Password is required</p>
                        }
                        {
                            errors.password?.type === 'minLength' && <p className='text-red-500'>Password Must be 6 characters or longer</p>
                        }

                        <div><a className="link link-hover">Forgot password?</a></div>


                              <button className="btn btn-primary text-black mt-4"> Login</button>                     
                        
                    </fieldset>
                    <p><small>New to this website? <Link state={{ from }} className="btn btn-link" to="/register">Register</Link></small></p>
                </form>
                <SocialLogin></SocialLogin>
            </div>
        </div>
    );
};

export default Login;








// import React from 'react';
// import { useForm } from 'react-hook-form';

// import useAuth from '../../../../hooks/useAuth';
// import SocialLogin from '../../SocialLogin/SocialLogin';
// import { Link, useLocation, useNavigate } from 'react-router';

// const Login = () => {
//   const { register, handleSubmit, formState: { errors } } = useForm();
//   const { signIn } = useAuth(); // ✅ enable signIn
//   const location = useLocation();
//   const navigate = useNavigate(); // ✅ enable navigate

//   const from = location.state?.from || '/';

//   const onSubmit = data => {
//     console.log(data);
//     signIn(data.email, data.password)
//       .then(result => {
//         console.log('Logged in user:', result.user);
//         navigate(from, { replace: true }); // ✅ redirect
//       })
//       .catch(error => console.error('Login error:', error));
//   };

//   return (
//     <div className="card bg-base-100 w-full max-w-sm shadow-2xl mx-auto mt-8">
//       <div className="card-body">
//         <h1 className="text-3xl font-bold mb-4 text-center">Login Now</h1>
//         <form onSubmit={handleSubmit(onSubmit)}>

//           <label className="label">Email</label>
//           <input
//             type="email"
//             {...register('email', { required: true })}
//             className="input input-bordered w-full"
//             placeholder="Enter your email"
//           />
//           {errors.email && (
//             <p className="text-red-500 mt-1">Email is required</p>
//           )}

//           <label className="label mt-4">Password</label>
//           <input
//             type="password"
//             {...register('password', {
//               required: true,
//               minLength: 6
//             })}
//             className="input input-bordered w-full"
//             placeholder="Enter your password"
//           />
//           {errors.password?.type === 'required' && 
//             <p className="text-red-500 mt-1">Password is required</p>
//           }
//           {errors.password?.type === 'minLength' && 
//             <p className="text-red-500 mt-1">
//               Password must be at least 6 characters long
//             </p>
//           }

//           <div className="text-right mt-2">
//             <a className="link link-hover text-sm">Forgot password?</a>
//           </div>

//           <button className="btn btn-neutral mt-4 w-full">Login</button>
//         </form>

//         {/* <p className="mt-4 text-sm text-center">
//           New to this website?{' '}
//           <Link to="/register" className="link link-hover text-blue-500">
//             Register
//           </Link>
//         </p> */}
//                <p><small>New to this website? <Link state={{ from }}
//                 className="btn btn-link" to="/register">Register</Link></small></p>

//         <div className="mt-6">
//           <SocialLogin />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;


//thik double

// import React from 'react';
// import { useForm } from 'react-hook-form';

// import useAuth from '../../../../hooks/useAuth';
// import SocialLogin from '../../SocialLogin/SocialLogin';
// import { Link, useLocation, useNavigate } from 'react-router';

// const Login = () => {
//   const { register, handleSubmit, formState: { errors } } = useForm();
//   const { signIn } = useAuth(); // ✅ enable signIn
//   const location = useLocation();
//   const navigate = useNavigate(); // ✅ enable navigate

//   const from = location.state?.from || '/';

//   const onSubmit = data => {
//     console.log(data);
//     signIn(data.email, data.password)
//       .then(result => {
//         console.log('Logged in user:', result.user);
//         navigate(from, { replace: true }); // ✅ redirect
//       })
//       .catch(error => console.error('Login error:', error));
//   };

//   return (
//     <div className="card bg-base-100 w-full max-w-sm shadow-2xl mx-auto mt-8">
//       <div className="card-body">
//         <h1 className="text-3xl font-bold mb-4 text-center">Login Now</h1>
//         <form onSubmit={handleSubmit(onSubmit)}>

//           <label className="label">Email</label>
//           <input
//             type="email"
//             {...register('email', { required: true })}
//             className="input input-bordered w-full"
//             placeholder="Enter your email"
//           />
//           {errors.email && (
//             <p className="text-red-500 mt-1">Email is required</p>
//           )}

//           <label className="label mt-4">Password</label>
//           <input
//             type="password"
//             {...register('password', {
//               required: true,
//               minLength: 6
//             })}
//             className="input input-bordered w-full"
//             placeholder="Enter your password"
//           />
//           {errors.password?.type === 'required' && 
//             <p className="text-red-500 mt-1">Password is required</p>
//           }
//           {errors.password?.type === 'minLength' && 
//             <p className="text-red-500 mt-1">
//               Password must be at least 6 characters long
//             </p>
//           }

//           <div className="text-right mt-2">
//             <a className="link link-hover text-sm">Forgot password?</a>
//           </div>

//           <button className="btn btn-neutral mt-4 w-full">Login</button>
//         </form>

//         <p className="mt-4 text-sm text-center">
//           New to this website?{' '}
//           <Link to="/register" className="link link-hover text-blue-500">
//             Register
//           </Link>
//         </p>

//         <div className="mt-6">
//           <SocialLogin />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;






// import React from 'react';
// import {useForm} from 'react-hook-form';
// import { Link, useLocation, useNavigate } from 'react-router';
// import useAuth from '../../../../hooks/useAuth';
// import SocialLogin from '../../SocialLogin/SocialLogin';






// const Login = () => {

//      const { register, handleSubmit, formState:{errors} } = useForm();

//     //    const {signIn} =useAuth();
//     const location = useLocation()
//           // console.log(location)
//     // const navigate = useNavigate();      
//    const from = location.state?.from || '/';

//       const onSubmit = data =>{
//     console.log(data)

//     // signIn(data.email, data.password)
//     // .then(result => {
//     //     console.log(result.user)
//     //     navigate(from);
//     // })
//     // .catch(error => console.log(error)
//     // )


//     }

//     return (
//         <div>
//         <form onSubmit={handleSubmit(onSubmit)} >

//  <h1 className="text-5xl font-bold">Login now!</h1>
//         <fieldset className="fieldset">

//          <label className="label">Email</label>
//           <input type="email" {...register('email')} className="input" placeholder="Email" />


//           <label className="label">Password</label>
//           <input type="password" {...register('password', {
          
//           required: true,
//           minLength: 6 

//           })} 
//           className="input" placeholder="Password" />
//              {
//                 errors.password?.type === 'required' && <p className='text-red-500'>
//                     Password is required
//                 </p>
//              }
//              {
//                 errors.password?.type === 'minLength' && <p className='bg-red-500'>
//                     Password must be 6 characters or longer 
//                     </p>
//              }



//           <div><a className="link link-hover">Forgot password?</a></div>

        
//   <button className="btn btn-neutral mt-4">Login</button>

//         </fieldset>


//         {/* <p><small>New to this Website? 
//             <Link  state={{form}}
    
//         className='btn btn-link ' to='/register' ></Link> Register </small></p> */}
//         <p><small>New to this Website? 
//             <Link  
    
//         className='btn btn-link ' to='/register' ></Link> Register </small></p>

// </form>
// <SocialLogin></SocialLogin>
//         </div>
//     );
// };

// export default Login;

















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