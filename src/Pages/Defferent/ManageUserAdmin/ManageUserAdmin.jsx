


// import React, { useEffect, useState } from 'react';

// import axios from 'axios';

// const roleOptions = [
//   { value: '', label: 'All Roles' },
//   { value: 'user', label: 'User / Tourist' },
//   { value: 'admin', label: 'Admin' },
//   { value: 'guide', label: 'Guide' },
// ];

// const ManageUserAdmin = () => {
//   const [users, setUsers] = useState([]);
//   const [searchText, setSearchText] = useState('');
//   const [selectedRole, setSelectedRole] = useState(roleOptions[0]); // All Roles default
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Fetch users from backend
//   const fetchUsers = async (search = '', role = '') => {
//     setLoading(true);
//     setError(null);
//     try {
//       // Adjust API endpoint and query params according to your backend
//       const res = await axios.get('/admin/users', {
//         params: {
//           search,
//           role,
//         },
//       });
//       setUsers(res.data.users || []);
//     } catch (err) {
//       setError('Failed to fetch users');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch all users initially
//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // Handle search input change (debounce or simple call)
//   const handleSearchChange = (e) => {
//     const value = e.target.value;
//     setSearchText(value);
//   };

//   // When search text or role changes, refetch users
//   useEffect(() => {
//     // Simple debounce - wait 500ms after user stops typing
//     const delayDebounce = setTimeout(() => {
//       fetchUsers(searchText.trim(), selectedRole.value);
//     }, 500);

//     return () => clearTimeout(delayDebounce);
//   }, [searchText, selectedRole]);

//   return (
//     <div className="max-w-6xl mx-auto p-6 bg-white rounded shadow mt-10">
//       <h1 className="text-3xl font-bold mb-6 text-center">Manage Users</h1>

//       <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
//         <input
//           type="text"
//           placeholder="Search by name or email"
//           value={searchText}
//           onChange={handleSearchChange}
//           className="input input-bordered w-full md:w-1/2"
//         />

//         <div className="w-full md:w-1/4">
//           <Select
//             options={roleOptions}
//             value={selectedRole}
//             onChange={setSelectedRole}
//             isClearable={false}
//           />
//         </div>
//       </div>

//       {loading ? (
//         <div className="text-center py-10 text-lg">Loading users...</div>
//       ) : error ? (
//         <div className="text-center py-10 text-red-600">{error}</div>
//       ) : users.length === 0 ? (
//         <div className="text-center py-10 text-gray-500">No users found.</div>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="table-auto w-full border-collapse border border-gray-300">
//             <thead>
//               <tr className="bg-gray-100">
//                 <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
//                 <th className="border border-gray-300 px-4 py-2 text-left">Email</th>
//                 <th className="border border-gray-300 px-4 py-2 text-left">Role</th>
//                 <th className="border border-gray-300 px-4 py-2 text-left">Created At</th>
//               </tr>
//             </thead>
//             <tbody>
//               {users.map((user) => (
//                 <tr key={user._id} className="hover:bg-gray-50">
//                   <td className="border border-gray-300 px-4 py-2">{user.name || '-'}</td>
//                   <td className="border border-gray-300 px-4 py-2">{user.email}</td>
//                   <td className="border border-gray-300 px-4 py-2 capitalize">{user.role || 'user'}</td>
//                   <td className="border border-gray-300 px-4 py-2">
//                     {new Date(user.createdAt).toLocaleDateString()}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageUserAdmin;
