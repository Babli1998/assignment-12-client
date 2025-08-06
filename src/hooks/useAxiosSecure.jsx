


// jwt ace

import axios from 'axios';
import React from 'react';
import useAuth from './useAuth';
import { useNavigate } from 'react-router';

const axiosSecure = axios.create({
    // baseURL: `https://server-tour.vercel.app`
    baseURL: `https://server-tour.vercel.app`
});

const useAxiosSecure = () => {
    const { user, logOut } = useAuth();
    const navigate = useNavigate();

    axiosSecure.interceptors.request.use(config => {
        config.headers.Authorization = `Bearer ${user?.accessToken}`
        return config;
    }, error => {
        return Promise.reject(error);
    })

    axiosSecure.interceptors.response.use(res => {
        return res;
    }, error => {
        const status = error.status;
        if (status === 403) {
            navigate('/forbidden');
        }
        else if (status === 401) {
            logOut()
                .then(() => {
                    navigate('/login')
                })
                .catch(() => { })
        }

        return Promise.reject(error);
    })


    return axiosSecure;
};

export default useAxiosSecure;






// import React from 'react';
// import axios from 'axios' 
// import UseAuth from './UseAuth';
// // import { useNavigate } from 'react-router';

// const axiosSecure = axios.create({
// baseURL:`https://server-tour.vercel.app`


// });




// const UseAxiosSecure = () => {
//     //jwt
// //     const  {user, logOut} = UseAuth();
// //     const navigate = useNavigate();  
    
// //        axiosSecure.interceptors.request.use( config => {
// //         config.headers.Authorization = `Bearer ${user.accessToken}`
// //         return config;
// //        },
// //    error =>{
// //     return Promise.reject(error);
// //    });
//     //end
//    //68-7(6min)
//     // axiosSecure.interceptors.response.use(res =>{
//     //     return res;
//     // }, error =>{
//     //     console.log( 'inside res interceptors', error.status);
//     //     const status = error.status;
        
//     //        if(status === 403 ){
//     //         navigate('/forbidden');

//     //        }
//     //        else if (status === 401){
//     //         logOut()
//     //         .then(() =>{
//     //               navigate('/login')

//     //         })
//     //         .catch(() =>{ })
         
//     //        }

//     //      return Promise.reject(error);

//     // })

// //end
//     return axiosSecure;
// };

// export default UseAxiosSecure;




//jwt ace

// import axios from 'axios';
// import React from 'react';
// import useAuth from './useAuth';
// import { useNavigate } from 'react-router';

// const axiosSecure = axios.create({
//     baseURL: `https://server-tour.vercel.app`
// });

// const useAxiosSecure = () => {
//     const { user, logOut } = useAuth();
//     const navigate = useNavigate();

//     axiosSecure.interceptors.request.use(config => {
//         config.headers.Authorization = `Bearer ${user?.accessToken}`
//         return config;
//     }, error => {
//         return Promise.reject(error);
//     })

//     axiosSecure.interceptors.response.use(res => {
//         return res;
//     }, error => {
//         const status = error.status;
//         if (status === 403) {
//             navigate('/forbidden');
//         }
//         else if (status === 401) {
//             logOut()
//                 .then(() => {
//                     navigate('/login')
//                 })
//                 .catch(() => { })
//         }

//         return Promise.reject(error);
//     })


//     return axiosSecure;
// };

// export default useAxiosSecure;


//double thik

// import axios from 'axios';
// import React from 'react';
// import useAuth from './useAuth';
// import { useNavigate } from 'react-router';

// const axiosSecure = axios.create({
//     baseURL: `https://server-tour.vercel.app`
// });

// const useAxiosSecure = () => {
//     const { user, logOut } = useAuth();
//     const navigate = useNavigate();

//     axiosSecure.interceptors.request.use(config => {
//         config.headers.Authorization = `Bearer ${user.accessToken}`
//         return config;
//     }, error => {
//         return Promise.reject(error);
//     })

//     axiosSecure.interceptors.response.use(res => {
//         return res;
//     }, error => {
//         const status = error.status;
//         if (status === 403) {
//             navigate('/forbidden');
//         }
//         else if (status === 401) {
//             logOut()
//                 .then(() => {
//                     navigate('/login')
//                 })
//                 .catch(() => { })
//         }

//         return Promise.reject(error);
//     })


//     return axiosSecure;
// };

// export default useAxiosSecure;





// import axios from 'axios';
// import React from 'react';
// import { useNavigate } from 'react-router';
// import useAuth from './useAuth';

// const axiosSecure = axios.create({
//     baseURL: `https://server-tour.vercel.app`
// });

// const useAxiosSecure = () => {

//     const { user, logOut } = useAuth();
//     const navigate = useNavigate();

// // jwt
//     axiosSecure.interceptors.request.use(config => {
//         config.headers.Authorization = `Bearer ${user.accessToken}`
//         return config;
//     }, error => {
//         return Promise.reject(error);
//     })

//     axiosSecure.interceptors.response.use(res => {
//         return res;
//     }, error => {
//         const status = error.status;
//         if (status === 403) {
//             // navigate('/forbidden');
//         }
//         else if (status === 401) {
//             logOut()
//                 .then(() => {
//                     navigate('/login')
//                 })
//                 .catch(() => { })
//         }

//         return Promise.reject(error);
//     })


//     return axiosSecure;
// };

// export default useAxiosSecure;




//1

// import axios from 'axios';
// import React from 'react';

// // import useAuth from './useAuth';
// // import { useNavigate } from 'react-router';

// const axiosSecure = axios.create({
//     baseURL: `https://server-tour.vercel.app`
// });

// const useAxiosSecure = () => {

//     // const { user, logOut } = useAuth();
//     // const navigate = useNavigate();

// //jwt
//     // axiosSecure.interceptors.request.use(config => {
//     //     config.headers.Authorization = `Bearer ${user.accessToken}`
//     //     return config;
//     // }, error => {
//     //     return Promise.reject(error);
//     // })

//     // axiosSecure.interceptors.response.use(res => {
//     //     return res;
//     // }, error => {
//     //     const status = error.status;
//     //     if (status === 403) {
//     //         // navigate('/forbidden');
//     //     }
//     //     else if (status === 401) {
//     //         logOut()
//     //             .then(() => {
//     //                 navigate('/login')
//     //             })
//     //             .catch(() => { })
//     //     }

//     //     return Promise.reject(error);
//     // })


//     return axiosSecure;
// };

// export default useAxiosSecure;



