
// Manage Profile (Tourist)

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import Modal from 'react-modal';

import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';

Modal.setAppElement('#root');

const ManageProfile = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const { data: profileData, isLoading, isError, error } = useQuery({
    queryKey: ['userProfile', user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      // const res = await axiosSecure.get(`/tours/${user?.email}`);
     const res = await axiosSecure.get(`/tours?email=${user?.email}`);

      // const res = await axiosSecure.get(`/guides?email=${user?.email}`);
      return res.data;
    }
  });

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    photoURL: '',
    phone: '',
    address: ''
  });

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync form state with fetched data
  useEffect(() => {
    if (profileData) {
      setFormData({


        // name: profileData.name || '',
        // email: profileData.email || '',
        // role: profileData.role || 'user',
        // photoURL: profileData.photoURL || '',
        // phone: profileData.phone || '',
        // address: profileData.address || ''



        guide: profileData.name || '',
        guideEmail: profileData.email || '',
        role: profileData.role || 'user',
        guideEmage: profileData.photoURL || '',
        phone: profileData.phone || '',
        address: profileData.address || ''

      });
    }
  }, [profileData]);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await axiosSecure.patch(`/tours/${user?.email}`, {

      // const res = await axiosSecure.patch(`/guides/${user?.email}`, {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        photoURL: formData.photoURL
      });
      const result = res.data;
      if (result.modifiedCount > 0) {
        alert('✅ Profile updated successfully!');
        setModalIsOpen(false);
      } else {
        alert('ℹ️ No changes were made.');
      }
    } catch (err) {
      console.error(err);
      alert('❌ Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return <p className="text-center mt-10">Loading profile...</p>;
  }

  if (isError) {
    return (
      <p className="text-center text-red-500 mt-10">
        Failed to load profile: {error.message}
      </p>
    );
  }

  return (
    <div>
      <h2 className="text-4xl text-center mt-6">Manage Profile (Tourist)</h2>

      <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg text-center">
        <h1 className="text-2xl font-semibold text-green-700 mb-4">
          Welcome, {formData.name || 'User'}!
        </h1>

        {formData.photoURL && (
          <img
            src={formData.photoURL}

            // src={formData.image}
            alt="Profile"
            className="w-32 h-32 rounded-full mx-auto mb-4"
          />
        )}

        <p className="mb-1"><strong>Email:</strong> {formData.guideEmail}</p>
        {/* <p className="mb-1"><strong> guideEmage:</strong> {formData. guideEmage}</p> */}
        <p className="mb-1"><strong> guideEmage:</strong> {formData.photo}</p>
        <p className="mb-1"><strong>Phone:</strong> {formData.phone || 'N/A'}</p>
        <p className="mb-1"><strong>Address:</strong> {formData.address || 'N/A'}</p>
        <p className="mb-3"><strong>Role:</strong> {formData.role}</p>

        <div className="mt-6 space-x-4">
          <button
            onClick={() => setModalIsOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Edit Profile
          </button>
          <button
            // onClick={() => navigate('/tourGuideProfile')}

            onClick={() => navigate('/join-astourguide')}

            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Apply for Tour Guide
          </button>
        </div>
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        contentLabel="Edit Profile Modal"
        className="bg-white p-6 max-w-lg mx-auto mt-20 rounded shadow-lg"
      >
        <h2 className="text-xl font-bold mb-4 text-center">Edit Your Profile</h2>

        <div className="space-y-4 text-left">
          <div>
            <label className="block font-medium">Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleEditChange}
              className="w-full p-2 border rounded"
            />
          </div>

          <div>
            <label className="block font-medium">Phone</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleEditChange}
              className="w-full p-2 border rounded"
            />
          </div>

          <div>
            <label className="block font-medium">Address</label>
            <input
              name="address"
              value={formData.address}
              onChange={handleEditChange}
              className="w-full p-2 border rounded"
            />
          </div>

          <div>
            <label className="block font-medium">Photo URL</label>
            <input
              name=" guideEmage"
              // value={formData. guideEmage}
              value={formData. photo}
              onChange={handleEditChange}
              className="w-full p-2 border rounded"
            />
          </div>

          <div>
            {/* <label className="block text-gray-500">Email (cannot edit)</label> */}

            <label className="block text-gray-500">Email {formData.email}</label>
            <input
              value={formData.email}
              disabled
              className="w-full p-2 border bg-gray-100 rounded"
            />
          </div>

          <div>
            <label className="block text-gray-500">Role (cannot edit)</label>
            <input
              value={formData.role}
              disabled
              className="w-full p-2 border bg-gray-100 rounded"
            />
          </div>
        </div>

        <div className="mt-6 text-right space-x-2">
          <button
            onClick={() => setModalIsOpen(false)}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ManageProfile;


//ad29

// // Manage Profile (Tourist)

// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router';
// import Modal from 'react-modal';

// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import useAuth from '../../../hooks/useAuth';

// Modal.setAppElement('#root');

// const ManageProfile = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const navigate = useNavigate();

//   const { data: profileData, isLoading, isError, error } = useQuery({
//     queryKey: ['userProfile', user?.email],
//     enabled: !!user?.email,
//     queryFn: async () => {
//       // const res = await axiosSecure.get(`/tours/${user?.email}`);

//       const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//       return res.data;
//     }
//   });

//   // Form state
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     role: '',
//     photoURL: '',
//     phone: '',
//     address: ''
//   });

//   const [modalIsOpen, setModalIsOpen] = useState(false);
//   const [loading, setLoading] = useState(false);

//   // Sync form state with fetched data
//   useEffect(() => {
//     if (profileData) {
//       setFormData({


//         // name: profileData.name || '',
//         // email: profileData.email || '',
//         // role: profileData.role || 'user',
//         // photoURL: profileData.photoURL || '',
//         // phone: profileData.phone || '',
//         // address: profileData.address || ''



//         guide: profileData.name || '',
//         guideEmail: profileData.email || '',
//         role: profileData.role || 'guide',
//         guideEmage: profileData.photoURL || '',
//         phone: profileData.phone || '',
//         address: profileData.address || ''

//       });
//     }
//   }, [profileData]);

//   const handleEditChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSave = async () => {
//     setLoading(true);
//     try {
//       const res = await axiosSecure.patch(`/tours/${user?.email}`, {
//         name: formData.name,
//         phone: formData.phone,
//         address: formData.address,
//         photoURL: formData.photoURL
//       });
//       const result = res.data;
//       if (result.modifiedCount > 0) {
//         alert('✅ Profile updated successfully!');
//         setModalIsOpen(false);
//       } else {
//         alert('ℹ️ No changes were made.');
//       }
//     } catch (err) {
//       console.error(err);
//       alert('❌ Failed to update profile.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (isLoading) {
//     return <p className="text-center mt-10">Loading profile...</p>;
//   }

//   if (isError) {
//     return (
//       <p className="text-center text-red-500 mt-10">
//         Failed to load profile: {error.message}
//       </p>
//     );
//   }

//   return (
//     <div>
//       <h2 className="text-4xl text-center mt-6">Manage Profile (Tourist)</h2>

//       <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg text-center">
//         <h1 className="text-2xl font-semibold text-green-700 mb-4">
//           Welcome, {formData.name || 'User'}!
//         </h1>

//         {formData.photoURL && (
//           <img
//             src={formData.photoURL}

//             // src={formData.image}
//             alt="Profile"
//             className="w-32 h-32 rounded-full mx-auto mb-4"
//           />
//         )}

//         <p className="mb-1"><strong>Email:</strong> {formData.guideEmail}</p>
//         <p className="mb-1"><strong> guideEmage:</strong> {formData. guideEmage}</p>
//         <p className="mb-1"><strong>Phone:</strong> {formData.phone || 'N/A'}</p>
//         <p className="mb-1"><strong>Address:</strong> {formData.address || 'N/A'}</p>
//         <p className="mb-3"><strong>Role:</strong> {formData.role}</p>

//         <div className="mt-6 space-x-4">
//           <button
//             onClick={() => setModalIsOpen(true)}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             Edit Profile
//           </button>
//           <button
//             // onClick={() => navigate('/tourGuideProfile')}

//             onClick={() => navigate('/join-astourguide')}

//             className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//           >
//             Apply for Tour Guide
//           </button>
//         </div>
//       </div>

//       {/* Edit Modal */}
//       <Modal
//         isOpen={modalIsOpen}
//         onRequestClose={() => setModalIsOpen(false)}
//         contentLabel="Edit Profile Modal"
//         className="bg-white p-6 max-w-lg mx-auto mt-20 rounded shadow-lg"
//       >
//         <h2 className="text-xl font-bold mb-4 text-center">Edit Your Profile</h2>

//         <div className="space-y-4 text-left">
//           <div>
//             <label className="block font-medium">Name</label>
//             <input
//               name="name"
//               value={formData.name}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Phone</label>
//             <input
//               name="phone"
//               value={formData.phone}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Address</label>
//             <input
//               name="address"
//               value={formData.address}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Photo URL</label>
//             <input
//               name=" guideEmage"
//               value={formData. guideEmage}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             {/* <label className="block text-gray-500">Email (cannot edit)</label> */}

//             <label className="block text-gray-500">Email {formData.email}</label>
//             <input
//               value={formData.email}
//               disabled
//               className="w-full p-2 border bg-gray-100 rounded"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-500">Role (cannot edit)</label>
//             <input
//               value={formData.role}
//               disabled
//               className="w-full p-2 border bg-gray-100 rounded"
//             />
//           </div>
//         </div>

//         <div className="mt-6 text-right space-x-2">
//           <button
//             onClick={() => setModalIsOpen(false)}
//             className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleSave}
//             disabled={loading}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             {loading ? 'Saving...' : 'Save Changes'}
//           </button>
//         </div>
//       </Modal>
//     </div>
//   );
// };

// export default ManageProfile;




//level1

// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router';
// import Modal from 'react-modal';

// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import useAuth from '../../../hooks/useAuth';

// Modal.setAppElement('#root');

// const ManageProfile = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const navigate = useNavigate();

//   const { data: profileData, isLoading, isError, error } = useQuery({
//     queryKey: ['userProfile', user?.email],
//     enabled: !!user?.email,
//     queryFn: async () => {
//       // const res = await axiosSecure.get(`/tours/${user?.email}`);

//       const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//       return res.data;
//     }
//   });

//   // Form state
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     role: '',
//     photoURL: '',
//     phone: '',
//     address: ''
//   });

//   const [modalIsOpen, setModalIsOpen] = useState(false);
//   const [loading, setLoading] = useState(false);

//   // Sync form state with fetched data
//   useEffect(() => {
//     if (profileData) {
//       setFormData({
//         name: profileData.name || '',
//         email: profileData.email || '',
//         role: profileData.role || 'user',
//         photoURL: profileData.photoURL || '',
//         phone: profileData.phone || '',
//         address: profileData.address || ''
//       });
//     }
//   }, [profileData]);

//   const handleEditChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSave = async () => {
//     setLoading(true);
//     try {
//       const res = await axiosSecure.patch(`/tours/${user?.email}`, {
//         name: formData.name,
//         phone: formData.phone,
//         address: formData.address,
//         photoURL: formData.photoURL
//       });
//       const result = res.data;
//       if (result.modifiedCount > 0) {
//         alert('✅ Profile updated successfully!');
//         setModalIsOpen(false);
//       } else {
//         alert('ℹ️ No changes were made.');
//       }
//     } catch (err) {
//       console.error(err);
//       alert('❌ Failed to update profile.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (isLoading) {
//     return <p className="text-center mt-10">Loading profile...</p>;
//   }

//   if (isError) {
//     return (
//       <p className="text-center text-red-500 mt-10">
//         Failed to load profile: {error.message}
//       </p>
//     );
//   }

//   return (
//     <div>
//       <h2 className="text-4xl text-center mt-6">Manage Profile (Tourist)</h2>

//       <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg text-center">
//         <h1 className="text-2xl font-semibold text-green-700 mb-4">
//           Welcome, {formData.name || 'User'}!
//         </h1>

//         {formData.photoURL && (
//           <img
//             src={formData.photoURL}
//             alt="Profile"
//             className="w-32 h-32 rounded-full mx-auto mb-4"
//           />
//         )}

//         <p className="mb-1"><strong>Email:</strong> {formData.email}</p>
//         <p className="mb-1"><strong>Phone:</strong> {formData.phone || 'N/A'}</p>
//         <p className="mb-1"><strong>Address:</strong> {formData.address || 'N/A'}</p>
//         <p className="mb-3"><strong>Role:</strong> {formData.role}</p>

//         <div className="mt-6 space-x-4">
//           <button
//             onClick={() => setModalIsOpen(true)}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             Edit Profile
//           </button>
//           <button
//             onClick={() => navigate('/tourGuideProfile')}
//             className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//           >
//             Apply for Tour Guide
//           </button>
//         </div>
//       </div>

//       {/* Edit Modal */}
//       <Modal
//         isOpen={modalIsOpen}
//         onRequestClose={() => setModalIsOpen(false)}
//         contentLabel="Edit Profile Modal"
//         className="bg-white p-6 max-w-lg mx-auto mt-20 rounded shadow-lg"
//       >
//         <h2 className="text-xl font-bold mb-4 text-center">Edit Your Profile</h2>

//         <div className="space-y-4 text-left">
//           <div>
//             <label className="block font-medium">Name</label>
//             <input
//               name="name"
//               value={formData.name}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Phone</label>
//             <input
//               name="phone"
//               value={formData.phone}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Address</label>
//             <input
//               name="address"
//               value={formData.address}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Photo URL</label>
//             <input
//               name="photoURL"
//               value={formData.photoURL}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             {/* <label className="block text-gray-500">Email (cannot edit)</label> */}

//             <label className="block text-gray-500">Email {formData.email}</label>
//             <input
//               value={formData.email}
//               disabled
//               className="w-full p-2 border bg-gray-100 rounded"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-500">Role (cannot edit)</label>
//             <input
//               value={formData.role}
//               disabled
//               className="w-full p-2 border bg-gray-100 rounded"
//             />
//           </div>
//         </div>

//         <div className="mt-6 text-right space-x-2">
//           <button
//             onClick={() => setModalIsOpen(false)}
//             className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleSave}
//             disabled={loading}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             {loading ? 'Saving...' : 'Save Changes'}
//           </button>
//         </div>
//       </Modal>
//     </div>
//   );
// };

// export default ManageProfile;






//thik

// import React, { useState } from 'react';
// import {  useNavigate } from 'react-router';
// import Modal from 'react-modal';
// import useAuth from '../../../hooks/useAuth'

// Modal.setAppElement('#root');

// const ManageProfile = () => {
//   const { user } = useAuth(); // your logged-in user info
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: user?.displayName || '',
//     email: user?.email || '',
//     role: user?.role || 'user',
//     photoURL: user?.photoURL || '',
//     phone: user?.phone || '',
//     address: user?.address || ''
//   });

//   const [modalIsOpen, setModalIsOpen] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleEditChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSave = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(
//         `https://server-tour.vercel.app/tours/${user?.email}`, // ✅ Updated backend URL
//         {
//           method: 'PATCH',
//           headers: {
//             'Content-Type': 'application/json'
//           },
//           body: JSON.stringify({
//             name: formData.name,
//             phone: formData.phone,
//             address: formData.address,
//             photoURL: formData.photoURL
//           })
//         }
//       );
//       const result = await res.json();
//       if (result.modifiedCount > 0) {
//         alert('✅ Profile updated successfully!');
//         setModalIsOpen(false);
//       } else {
//         alert('ℹ️ No changes were made.');
//       }
//     } catch (err) {
//       console.error(err);
//       alert('❌ Failed to update profile.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     < div>

//     <h2 className='text-4xl'>Manage Profile Tourist</h2>


//     <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg text-center">
//         profile
          
       

//       <h1 className="text-2xl font-semibold text-green-700 mb-4">
//         Welcome, {formData.name || 'User'}!
//       </h1>

//       {formData.photoURL && (
//         <img
//           src={formData.photoURL}

//           // src={formData.image}


//           alt="Profile"
//           className="w-32 h-32 rounded-full mx-auto mb-4"
//         />
//       )}

//       <p className="mb-1"><strong>Email:</strong> {formData.email}</p>
//       <p className="mb-1"><strong>Phone:</strong> {formData.phone || 'N/A'}</p>
//       <p className="mb-1"><strong>Address:</strong> {formData.address || 'N/A'}</p>
//       <p className="mb-3"><strong>Role:</strong> {formData.role}</p>

//       <div className="mt-6 space-x-4">
//         <button
//           onClick={() => setModalIsOpen(true)}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Edit Profile
//         </button>

//     {/* ekhane bosate hobe */}
//         <button
//           // onClick={() => navigate('/join-tour-guide')}

//           onClick={() => navigate('/tourGuideProfile')}
//           className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//         >
//           Apply for Tour Guide
//         </button>
//       </div>

//       {/* Edit Modal */}
//       <Modal
//         isOpen={modalIsOpen}
//         onRequestClose={() => setModalIsOpen(false)}
//         contentLabel="Edit Profile Modal"
//         className="bg-white p-6 max-w-lg mx-auto mt-20 rounded shadow-lg"
//       >
//         <h2 className="text-xl font-bold mb-4 text-center">Edit Your Profile</h2>

//         <div className="space-y-4 text-left">
//           <div>
//             <label className="block font-medium">Name</label>
//             <input
//               name="name"
//               value={formData.name}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Phone</label>
//             <input
//               name="phone"
//               value={formData.phone}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Address</label>
//             <input
//               name="address"
//               value={formData.address}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Photo URL</label>
//             <input
//               name="photoURL"
//               value={formData.photoURL}

//               // value={formData.image}

//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-500">Email (cannot edit)</label>
//             <input
//               value={formData.email}
//               disabled
//               className="w-full p-2 border bg-gray-100 rounded"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-500">Role (cannot edit)</label>
//             <input
//               value={formData.role}
//               disabled
//               className="w-full p-2 border bg-gray-100 rounded"
//             />
//           </div>
//         </div>

//         <div className="mt-6 text-right space-x-2">
//           <button
//             onClick={() => setModalIsOpen(false)}
//             className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleSave}
//             disabled={loading}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             {loading ? 'Saving...' : 'Save Changes'}
//           </button>
       
          


//         </div>
//       </Modal>
//     </div>
//         </div>
//   );
// };

// export default ManageProfile;



//thik double
// import React, { useState } from 'react';
// import {  useNavigate } from 'react-router';
// import Modal from 'react-modal';
// import useAuth from '../../../hooks/useAuth'

// Modal.setAppElement('#root');

// const ManageProfile = () => {
//   const { user } = useAuth(); // your logged-in user info
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: user?.displayName || '',
//     email: user?.email || '',
//     role: user?.role || 'user',
//     photoURL: user?.photoURL || '',
//     phone: user?.phone || '',
//     address: user?.address || ''
//   });

//   const [modalIsOpen, setModalIsOpen] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleEditChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSave = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(
//         `https://server-tour.vercel.app/tours/${user?.email}`, // ✅ Updated backend URL
//         {
//           method: 'PATCH',
//           headers: {
//             'Content-Type': 'application/json'
//           },
//           body: JSON.stringify({
//             name: formData.name,
//             phone: formData.phone,
//             address: formData.address,
//             photoURL: formData.photoURL
//           })
//         }
//       );
//       const result = await res.json();
//       if (result.modifiedCount > 0) {
//         alert('✅ Profile updated successfully!');
//         setModalIsOpen(false);
//       } else {
//         alert('ℹ️ No changes were made.');
//       }
//     } catch (err) {
//       console.error(err);
//       alert('❌ Failed to update profile.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg text-center">
//         profile

//       <h1 className="text-2xl font-semibold text-green-700 mb-4">
//         Welcome, {formData.name || 'User'}!
//       </h1>

//       {formData.photoURL && (
//         <img
//           src={formData.photoURL}
//           alt="Profile"
//           className="w-32 h-32 rounded-full mx-auto mb-4"
//         />
//       )}

//       <p className="mb-1"><strong>Email:</strong> {formData.email}</p>
//       <p className="mb-1"><strong>Phone:</strong> {formData.phone || 'N/A'}</p>
//       <p className="mb-1"><strong>Address:</strong> {formData.address || 'N/A'}</p>
//       <p className="mb-3"><strong>Role:</strong> {formData.role}</p>

//       <div className="mt-6 space-x-4">
//         <button
//           onClick={() => setModalIsOpen(true)}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Edit Profile
//         </button>

//     {/* ekhane bosate hobe */}
//         <button
//           // onClick={() => navigate('/join-tour-guide')}
//           onClick={() => navigate('/tourGuideProfile')}
//           className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//         >
//           Apply for Tour Guide
//         </button>
//       </div>

//       {/* Edit Modal */}
//       <Modal
//         isOpen={modalIsOpen}
//         onRequestClose={() => setModalIsOpen(false)}
//         contentLabel="Edit Profile Modal"
//         className="bg-white p-6 max-w-lg mx-auto mt-20 rounded shadow-lg"
//       >
//         <h2 className="text-xl font-bold mb-4 text-center">Edit Your Profile</h2>

//         <div className="space-y-4 text-left">
//           <div>
//             <label className="block font-medium">Name</label>
//             <input
//               name="name"
//               value={formData.name}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Phone</label>
//             <input
//               name="phone"
//               value={formData.phone}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Address</label>
//             <input
//               name="address"
//               value={formData.address}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Photo URL</label>
//             <input
//               name="photoURL"
//               value={formData.photoURL}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-500">Email (cannot edit)</label>
//             <input
//               value={formData.email}
//               disabled
//               className="w-full p-2 border bg-gray-100 rounded"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-500">Role (cannot edit)</label>
//             <input
//               value={formData.role}
//               disabled
//               className="w-full p-2 border bg-gray-100 rounded"
//             />
//           </div>
//         </div>

//         <div className="mt-6 text-right space-x-2">
//           <button
//             onClick={() => setModalIsOpen(false)}
//             className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleSave}
//             disabled={loading}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             {loading ? 'Saving...' : 'Save Changes'}
//           </button>
       
//         </div>
//       </Modal>
//     </div>
//   );
// };

// export default ManageProfile;





//last

// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router';
// import Modal from 'react-modal';

// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import useAuth from '../../../hooks/useAuth';

// Modal.setAppElement('#root');

// const ManageProfile = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const navigate = useNavigate();

//   const { data: profileData, isLoading, isError, error } = useQuery({
//     queryKey: ['userProfile', user?.email],
//     enabled: !!user?.email,
//     queryFn: async () => {
//       // const res = await axiosSecure.get(`/tours/${user?.email}`);

//       const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//       return res.data;
//     }
//   });

//   // Form state
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     role: '',
//     photoURL: '',
//     phone: '',
//     address: ''
//   });

//   const [modalIsOpen, setModalIsOpen] = useState(false);
//   const [loading, setLoading] = useState(false);

//   // Sync form state with fetched data
//   useEffect(() => {
//     if (profileData) {
//       setFormData({


//         name: profileData.name || '',
//         email: profileData.email || '',
//         role: profileData.role || 'user',
//         photoURL: profileData.photoURL || '',
//         phone: profileData.phone || '',
//         address: profileData.address || ''



//         // guide: profileData.name || '',
//         // guideEmail: profileData.email || '',
//         // role: profileData.role || 'guide',
//         // guideEmage: profileData.photoURL || '',
//         // phone: profileData.phone || '',
//         // address: profileData.address || ''

//       });
//     }
//   }, [profileData]);

//   const handleEditChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSave = async () => {
//     setLoading(true);
//     try {
//       const res = await axiosSecure.patch(`/tours/${user?.email}`, {
//         name: formData.name,
//         phone: formData.phone,
//         address: formData.address,
//         photoURL: formData.photoURL
//       });
//       const result = res.data;
//       if (result.modifiedCount > 0) {
//         alert('✅ Profile updated successfully!');
//         setModalIsOpen(false);
//       } else {
//         alert('ℹ️ No changes were made.');
//       }
//     } catch (err) {
//       console.error(err);
//       alert('❌ Failed to update profile.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (isLoading) {
//     return <p className="text-center mt-10">Loading profile...</p>;
//   }

//   if (isError) {
//     return (
//       <p className="text-center text-red-500 mt-10">
//         Failed to load profile: {error.message}
//       </p>
//     );
//   }

//   return (
//     <div>
//       <h2 className="text-4xl text-center mt-6">Manage Profile (Tourist)</h2>

//       <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg text-center">
//         <h1 className="text-2xl font-semibold text-green-700 mb-4">
//           Welcome, {formData.name || 'User'}!
//         </h1>

//         {formData.photoURL && (
//           <img
//             src={formData.photoURL}

//             // src={formData.image}
//             alt="Profile"
//             className="w-32 h-32 rounded-full mx-auto mb-4"
//           />
//         )}

//         <p className="mb-1"><strong>Email:</strong> {formData.email}</p>
//         <p className="mb-1"><strong>Phone:</strong> {formData.phone || 'N/A'}</p>
//         <p className="mb-1"><strong>Address:</strong> {formData.address || 'N/A'}</p>
//         <p className="mb-3"><strong>Role:</strong> {formData.role}</p>

//         <div className="mt-6 space-x-4">
//           <button
//             onClick={() => setModalIsOpen(true)}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             Edit Profile
//           </button>
//           <button
//             // onClick={() => navigate('/tourGuideProfile')}

//             onClick={() => navigate('/join-astourguide')}

//             className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//           >
//             Apply for Tour Guide
//           </button>
//         </div>
//       </div>

//       {/* Edit Modal */}
//       <Modal
//         isOpen={modalIsOpen}
//         onRequestClose={() => setModalIsOpen(false)}
//         contentLabel="Edit Profile Modal"
//         className="bg-white p-6 max-w-lg mx-auto mt-20 rounded shadow-lg"
//       >
//         <h2 className="text-xl font-bold mb-4 text-center">Edit Your Profile</h2>

//         <div className="space-y-4 text-left">
//           <div>
//             <label className="block font-medium">Name</label>
//             <input
//               name="name"
//               value={formData.name}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Phone</label>
//             <input
//               name="phone"
//               value={formData.phone}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Address</label>
//             <input
//               name="address"
//               value={formData.address}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Photo URL</label>
//             <input
//               name="photoURL"
//               value={formData.photoURL}
//               onChange={handleEditChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>

//           <div>
//             {/* <label className="block text-gray-500">Email (cannot edit)</label> */}

//             <label className="block text-gray-500">Email {formData.email}</label>
//             <input
//               value={formData.email}
//               disabled
//               className="w-full p-2 border bg-gray-100 rounded"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-500">Role (cannot edit)</label>
//             <input
//               value={formData.role}
//               disabled
//               className="w-full p-2 border bg-gray-100 rounded"
//             />
//           </div>
//         </div>

//         <div className="mt-6 text-right space-x-2">
//           <button
//             onClick={() => setModalIsOpen(false)}
//             className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleSave}
//             disabled={loading}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             {loading ? 'Saving...' : 'Save Changes'}
//           </button>
//         </div>
//       </Modal>
//     </div>
//   );
// };

// export default ManageProfile;

