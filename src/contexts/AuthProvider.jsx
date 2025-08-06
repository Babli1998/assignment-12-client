


import React, { useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../firebase.init';
import { AuthContext } from './AuthContext';



//social
const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({children}) => {

const [user, setUser] = useState(null)
const [loading, setLoading] = useState(true);

// // email,pass

const createUser = (email, password) => {
     setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
}
 
// // signin
const signIn = (email, password) => {
    setLoading(true);
 return signInWithEmailAndPassword(auth, email, password);
}

//social
const signInWithGoogle = () => {

    setLoading(true);
    return signInWithPopup(auth, googleProvider);

}


    const updateUserProfile = profileInfo => {
        return updateProfile(auth.currentUser, profileInfo);
    }

// // logout
const logOut = () => {

    setLoading(true);
    return signOut(auth);
}

useEffect(() =>{

const unSubscribe = onAuthStateChanged(auth, currentUser =>{

    setUser(currentUser);
    console.log('user in the auth change', currentUser);
    setLoading(false);
});
return () => {
    unSubscribe();
}

}, []);

    const authInfo = {
        
        user,
        loading,
        createUser,
        signIn,
   signInWithGoogle ,
   updateUserProfile ,
        logOut,

    }

    return (
       
      <div>
  <AuthContext value={ authInfo}>

         {children}

       </AuthContext>

      </div>
     


    );
};

export default AuthProvider;


//thik double

// import React, { useEffect, useState } from 'react';
// import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
// import { auth } from '../firebase.init';
// import { AuthContext } from './AuthContext';



// //social
// const googleProvider = new GoogleAuthProvider();

// const AuthProvider = ({children}) => {

// const [user, setUser] = useState(null)
// const [loading, setLoading] = useState(true);

// // // email,pass

// const createUser = (email, password) => {
//      setLoading(true);
//     return createUserWithEmailAndPassword(auth, email, password);
// }
 
// // // signin
// const signIn = (email, password) => {
//     setLoading(true);
//  return signInWithEmailAndPassword(auth, email, password);
// }

// //social
// const signInWithGoogle = () => {

//     setLoading(true);
//     return signInWithPopup(auth, googleProvider);

// }


//     const updateUserProfile = profileInfo => {
//         return updateProfile(auth.currentUser, profileInfo);
//     }

// // // logout
// const logOut = () => {

//     setLoading(true);
//     return signOut(auth);
// }

// useEffect(() =>{

// const unSubscribe = onAuthStateChanged(auth, currentUser =>{

//     setUser(currentUser);
//     console.log('user in the auth change', currentUser);
//     setLoading(false);
// });
// return () => {
//     unSubscribe();
// }

// }, []);

//     const authInfo = {
        
//         user,
//         loading,
//         createUser,
//         signIn,
//    signInWithGoogle ,
//    updateUserProfile ,
//         logOut,

//     }

//     return (
       
//       <div>
//   <AuthContext value={ authInfo}>

//          {children}

//        </AuthContext>

//       </div>
     


//     );
// };

// export default AuthProvider;











// import React, { useEffect, useState } from 'react';



// import { auth } from '../../firebase/firebase.init';
// import { AuthContext } from './AuthContext/AuthContext';

// const googleProvider = new GoogleAuthProvider();

// const AuthProvider = ({ children }) => {
//     const [user, setUser] = useState(null);
//     const [loading, setLoading] = useState(true);

//     const createUser = (email, password) => {
//         setLoading(true);
//         return createUserWithEmailAndPassword(auth, email, password);
//     }

//     const signIn = (email, password) => {
//         setLoading(true);
//         return signInWithEmailAndPassword(auth, email, password);
//     }

//     const signInWithGoogle = () => {
//         setLoading(true);
//         return signInWithPopup(auth, googleProvider);
//     }

// //     const updateUserProfile = profileInfo => {
// //         return updateProfile(auth.currentUser, profileInfo);
// //     }

//     const logOut = () => {
//         setLoading(true);
//         return signOut(auth);
//     }

//     useEffect(() => {
//         const unSubscribe = onAuthStateChanged(auth, currentUser => {
//             setUser(currentUser);
//             console.log('user in the auth state change', currentUser)
//             setLoading(false);
//         });

//         return () => {
//             unSubscribe();
//         }
//     }, [])

//     const authInfo = {
//         user,
//         loading,
//         createUser,
//         signIn,
//         signInWithGoogle,
//         // updateUserProfile,
//         logOut
//     }

//     return (
//         <AuthContext value={authInfo}>
//             {children}
//         </AuthContext>
//     );
// };

// export default AuthProvider;
