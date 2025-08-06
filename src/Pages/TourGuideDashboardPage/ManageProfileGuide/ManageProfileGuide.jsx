


import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';


import  useAuth from  '../../../hooks/useAuth'
import useAxiosSecure from '../../../hooks/useAxiosSecure'
import Modal from 'react-modal';

Modal.setAppElement('#root');

const ManageProfileGuide = () => {
  const { user } = useAuth(); // from context
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // GET user profile from DB by email
  const { data: userProfile = {}, isLoading } = useQuery({
    // queryKey: ['userProfile', user?.email],

    queryKey: ['manage-profileguide', user?.email],
    queryFn: async () => {
    //   const res = await axiosSecure.get(`/users/${user.email}`);
      // const res = await axiosSecure.get(`/guides/${user?.email}`);

      const res = await axiosSecure.get(`/manage-profileguide/${user?.email}`);
      return res.data;
    },
    enabled: !!user?.email, // wait for auth to load
  });

  // UPDATE mutation
  const updateMutation = useMutation({
    mutationFn: async (updatedData) => {
    //   const res = await axiosSecure.put(`/users/${user.email}`, updatedData);
      // const res = await axiosSecure.put(`/guides/${user?.email}`, updatedData);

      const res = await axiosSecure.put(`/manage-profileguide/:email/${user?.email}`, updatedData);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['userProfile']);

    //   queryClient.invalidateQueries(['manage-profileguide']);
      setIsModalOpen(false);
    }
  });

  const openModal = () => {
    setFormData(userProfile);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMutation.mutate(formData);
  };

  if (isLoading) return <p className="text-center mt-6">Loading profile...</p>;

  return (
    // <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md text-center">

    <div className="max-w-xl mx-auto rounded-xl shadow-md text-center p-12">
      <h2 className="text-2xl font-bold mb-4">Welcome, {userProfile.name}!</h2>

      <img 
        // src={userProfile.photoURL || '/default-avatar.png'} 

        src={userProfile.photoURL || '/default-avatar.png'} 
        alt="Profile" 
        className="w-24 h-24 mx-auto rounded-full object-cover mb-3" 
      />

      <p className="text-lg"><strong>Email:</strong> {userProfile.email}</p>
      <p className="text-lg"><strong>Role:</strong> {userProfile.role}</p>

      <button 
        onClick={openModal} 
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Edit Profile
      </button>

      {/* Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onRequestClose={closeModal}
        className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto mt-20"
        overlayClassName="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-start"
      >
        <h3 className="text-xl font-semibold mb-4">Edit Your Profile</h3>


        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium">Name</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name || ''} 
              onChange={handleChange} 
              className="w-full border rounded px-3 py-2"
              required 
            />
          </div>

          <div>
            <label className="block font-medium">Photo URL</label>
            <input 
              type="text" 
              name="photoURL" 
              value={formData.photoURL || ''} 
              onChange={handleChange} 
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block font-medium">Email</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email || ''} 
              disabled 
              className="w-full border bg-gray-100 rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block font-medium">Role</label>
            <input 
              type="text" 
              name="role" 
              value={formData.role || ''} 
              disabled 
              className="w-full border bg-gray-100 rounded px-3 py-2"
            />
          </div>

          <div className="flex justify-end space-x-2">
            <button 
              type="button" 
              onClick={closeModal} 
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Save
            </button>
          </div>
        </form>
      </Modal>


    </div>
  );
};

export default ManageProfileGuide;









//ad4
// import { useState } from 'react';
// import { useForm } from 'react-hook-form';
// // import useAuth from '../../hooks/useAuth'; // adjust path if needed
// // import useAxiosSecure from '../../hooks/useAxiosSecure';
// import Swal from 'sweetalert2';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const ManageProfile = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const { register, handleSubmit, reset } = useForm({
//     defaultValues: {
//       name: user?.displayName,
//       photoURL: user?.photoURL,
//     },
//   });

//   const openModal = () => {
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     reset();
//     setIsModalOpen(false);
//   };

//   const onSubmit = async (data) => {
//     const updatedUserData = {
//       name: data.name,
//       photoURL: data.photoURL,
//       email: user?.email, // email is not editable, but sent for identification
//       deliver_status: 'not-collected', // ✅ added
//     };

//     try {
//       // const res = await axiosSecure.put(`/users/${user?.email}`, updatedUserData);

//       const res = await axiosSecure.put(`/tours/${user?.email}`, updatedUserData);
//       if (res.data.modifiedCount > 0) {
//         Swal.fire('Updated!', 'Your profile has been updated.', 'success');
//         closeModal();
//       }
//     } catch (error) {
//       Swal.fire('Error', error.message || 'Update failed', 'error');
//     }
//   };

//   return (
//     <div className="p-6 max-w-xl mx-auto">
//       {/* <h2 className="text-2xl font-bold mb-4">👋 Welcome, {user?.displayName || 'User'}!</h2> */}

//       <h2 className="text-2xl font-bold mb-4">👋 Welcome, {user?.displayName || 'guide'}!</h2>
      
//       <div className="bg-white shadow rounded-lg p-4 space-y-4">
//         <img
//           src={user?.photoURL || '/default-user.png'}
//           alt="User"
//           className="w-32 h-32 rounded-full object-cover mx-auto"
//         />
//         <p><strong>Name:</strong> {user?.displayName}</p>
//         <p><strong>Email:</strong> {user?.email}</p>
//         {/* <p><strong>Role:</strong> {user?.role || 'User'}</p> */}
//         <p><strong>Role:</strong> {user?.role || 'guide'}</p>

//         <button onClick={openModal} className="btn btn-primary w-full">
//           ✏️ Edit Profile
//         </button>
//       </div>

//       {/* Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg relative">
//             <button onClick={closeModal} className="absolute top-2 right-3 text-xl font-bold">&times;</button>
//             <h3 className="text-xl font-semibold mb-4">Edit Profile</h3>

//             <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//               <div>
//                 <label className="block mb-1">Name</label>
//                 <input
//                   type="text"
//                   {...register('name')}
//                   className="input input-bordered w-full"
//                 />
//               </div>

//               <div>
//                 <label className="block mb-1">Photo URL</label>
//                 <input
//                   type="text"
//                   {...register('photoURL')}
//                   className="input input-bordered w-full"
//                 />
//               </div>

//               <div>
//                 <label className="block mb-1">Email</label>
//                 <input
//                   type="text"
//                   value={user?.email}
//                   disabled
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               <div>
//                 <label className="block mb-1">Role</label>
//                 <input
//                   type="text"
//                   // value={user?.role || 'User'}

//                   value={user?.role || 'guide'}
//                   disabled
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               <button type="submit" className="btn btn-success w-full">
//                 ✅ Save Changes
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageProfile;



// import React, { useState } from "react";
// import useAuth from "../../../hooks/useAuth"; // your auth hook

// const ManageProfile = () => {
//   const { user, updateUser } = useAuth(); 
//   // Assume updateUser is a function to update user info (you can replace with your API call)

//   const [editMode, setEditMode] = useState(false);
//   const [formData, setFormData] = useState({
//     name: user.name || "",
//     phone: user.phone || "",
//     bio: user.bio || "",
//     photoURL: user.photoURL || "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Call your API or auth update function here
//     updateUser(formData);
//     setEditMode(false);
//   };

//   return (
//     <div className="p-6 max-w-xl mx-auto">
//       <h1 className="text-3xl font-bold mb-4">Welcome, {user.name}!</h1>

//       <div className="flex items-center space-x-4 mb-6">
//         <img
//           src={user.photoURL || "https://via.placeholder.com/100"}
//           alt="Profile"
//           className="w-24 h-24 rounded-full object-cover"
//         />
//         <div>
//           {/* <p><strong>Name:</strong> {user.name}</p> */}
//           <p><strong>Email:</strong> {user.email}</p>
//           <p><strong>Role:</strong> {user.role}</p>
//           <p><strong>Phone:</strong> {user.phone || "Not provided"}</p>
//           <p><strong>Bio:</strong> {user.bio || "No bio available"}</p>
//         </div>
//       </div>

//       <button
//         onClick={() => setEditMode(true)}
//         className="btn btn-primary"
//       >
//         Edit Profile
//       </button>

//       {/* Edit Modal */}
//       {editMode && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
//           onClick={() => setEditMode(false)}
//         >
//           <div
//             className="bg-white rounded p-6 w-full max-w-md"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h2 className="text-xl font-semibold mb-4">Edit Profile</h2>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div>
//                 <label className="block font-medium">Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                   className="input input-bordered w-full"
//                 />
//               </div>

//               <div>
//                 <label className="block font-medium">Phone</label>
//                 <input
//                   type="text"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   className="input input-bordered w-full"
//                 />
//               </div>

//               <div>
//                 <label className="block font-medium">Bio</label>
//                 <textarea
//                   name="bio"
//                   value={formData.bio}
//                   onChange={handleChange}
//                   className="textarea textarea-bordered w-full"
//                   rows={3}
//                 />
//               </div>

//               <div>
//                 <label className="block font-medium">Photo URL</label>
//                 <input
//                   type="text"
//                   name="photoURL"
//                   value={formData.photoURL}
//                   onChange={handleChange}
//                   className="input input-bordered w-full"
//                 />
//               </div>

//               {/* Display Email & Role (not editable) */}
//               <div>
//                 <p><strong>Email:</strong> {user.email}</p>
//                 <p><strong>Role:</strong> {user.role}</p>
//               </div>

//               <div className="flex justify-end space-x-4 mt-6">
//                 <button
//                   type="button"
//                   onClick={() => setEditMode(false)}
//                   className="btn btn-outline"
//                 >
//                   Cancel
//                 </button>
//                 <button type="submit" className="btn btn-primary">
//                   Save Changes
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageProfile;













//ad29
// import React, { useState } from 'react';
// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';


// import  useAuth from  '../../../hooks/useAuth'
// import useAxiosSecure from '../../../hooks/useAxiosSecure'
// import Modal from 'react-modal';

// Modal.setAppElement('#root');

// const ManageProfileGuide = () => {
//   const { user } = useAuth(); // from context
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [formData, setFormData] = useState({});
//   const axiosSecure = useAxiosSecure();
//   const queryClient = useQueryClient();

//   // GET user profile from DB by email
//   const { data: userProfile = {}, isLoading } = useQuery({
//     // queryKey: ['userProfile', user?.email],

//     queryKey: ['manage-profileguide', user?.email],
//     queryFn: async () => {
//     //   const res = await axiosSecure.get(`/users/${user.email}`);

//       // const res = await axiosSecure.get(`/guides/${user?.email}`);

//       const res = await axiosSecure.get(`/manage-profileguide/${user?.email}`);
//       return res.data;
//     },
//     enabled: !!user?.email, // wait for auth to load
//   });

//   // UPDATE mutation
//   const updateMutation = useMutation({
//     mutationFn: async (updatedData) => {
//     //   const res = await axiosSecure.put(`/users/${user.email}`, updatedData);

//       // const res = await axiosSecure.put(`/guides/${user?.email}`, updatedData);

//       const res = await axiosSecure.put(`/manage-profileguide/:email/${user?.email}`, updatedData);
//       return res.data;
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries(['userProfile']);

//     //   queryClient.invalidateQueries(['manage-profileguide']);
//       setIsModalOpen(false);
//     }
//   });

//   const openModal = () => {
//     setFormData(userProfile);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => setIsModalOpen(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     updateMutation.mutate(formData);
//   };

//   if (isLoading) return <p className="text-center mt-6">Loading profile...</p>;

//   return (
//     // <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md text-center">

//     <div className="max-w-xl mx-auto rounded-xl shadow-md text-center p-12">
//       <h2 className="text-2xl font-bold mb-4">Welcome, {userProfile.name}!</h2>

//       <img 
//         // src={userProfile.photoURL || '/default-avatar.png'} 

//         src={userProfile.photoURL || '/default-avatar.png'} 
//         alt="Profile" 
//         className="w-24 h-24 mx-auto rounded-full object-cover mb-3" 
//       />

//       <p className="text-lg"><strong>Email:</strong> {userProfile.email}</p>
//       <p className="text-lg"><strong>Role:</strong> {userProfile.role}</p>

//       <button 
//         onClick={openModal} 
//         className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//       >
//         Edit Profile
//       </button>

//       {/* Modal */}
//       <Modal 
//         isOpen={isModalOpen} 
//         onRequestClose={closeModal}
//         className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto mt-20"
//         overlayClassName="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-start"
//       >
//         <h3 className="text-xl font-semibold mb-4">Edit Your Profile</h3>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block font-medium">Name</label>
//             <input 
//               type="text" 
//               name="name" 
//               value={formData.name || ''} 
//               onChange={handleChange} 
//               className="w-full border rounded px-3 py-2"
//               required 
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Photo URL</label>
//             <input 
//               type="text" 
//               name="photoURL" 
//               value={formData.photoURL || ''} 
//               onChange={handleChange} 
//               className="w-full border rounded px-3 py-2"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Email</label>
//             <input 
//               type="email" 
//               name="email" 
//               value={formData.email || ''} 
//               disabled 
//               className="w-full border bg-gray-100 rounded px-3 py-2"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Role</label>
//             <input 
//               type="text" 
//               name="role" 
//               value={formData.role || ''} 
//               disabled 
//               className="w-full border bg-gray-100 rounded px-3 py-2"
//             />
//           </div>

//           <div className="flex justify-end space-x-2">
//             <button 
//               type="button" 
//               onClick={closeModal} 
//               className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
//             >
//               Cancel
//             </button>
//             <button 
//               type="submit" 
//               className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//             >
//               Save
//             </button>
//           </div>
//         </form>
//       </Modal>
//     </div>
//   );
// };

// export default ManageProfileGuide;
