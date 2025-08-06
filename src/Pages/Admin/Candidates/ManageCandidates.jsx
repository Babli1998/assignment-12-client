

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const fetchApplications = async (axiosSecure) => {
  const { data } = await axiosSecure.get('/applications', {
    params: { status: 'pending' },
  });
  return data;
};

const ManageCandidates = () => {
  const [axiosSecure] = useAxiosSecure();

  const { data: applications = [], isLoading, isError, refetch } = useQuery(
    ['applications', { status: 'pending' }],
    () => fetchApplications(axiosSecure),
    { staleTime: 5 * 60 * 1000 } // 5 min caching
  );

  const handleAccept = async (applicant) => {
    try {
      await axiosSecure.patch(`/users/role/${applicant.email}`, { role: 'tour-guide' });
      await axiosSecure.delete(`/applications/${applicant._id}`);
      Swal.fire('Success', `${applicant.name} is now a Tour Guide!`, 'success');
      refetch();
    } catch (error) {
      Swal.fire('Error', 'Failed to accept application', 'error');
    }
  };

  const handleReject = async (id, name) => {
    try {
      await axiosSecure.delete(`/applications/${id}`);
      Swal.fire('Rejected', `${name}'s application removed`, 'info');
      refetch();
    } catch (error) {
      Swal.fire('Error', 'Failed to reject application', 'error');
    }
  };

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg">Loading applications...</p>
      </div>
    );

  if (isError)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-red-500 text-lg">Error loading applications!</p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Manage Candidates</h1>

      {applications.length === 0 ? (
        <p className="text-center text-gray-600">No pending applications found.</p>
      ) : (
        <div className="overflow-x-auto rounded shadow border border-gray-200">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 border">#</th>
                <th className="px-4 py-3 border">Name</th>
                <th className="px-4 py-3 border">Email</th>
                <th className="px-4 py-3 border">Role</th>
                <th className="px-4 py-3 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app, idx) => (
                <tr key={app._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 border">{idx + 1}</td>
                  <td className="px-4 py-3 border">{app.name}</td>
                  <td className="px-4 py-3 border">{app.email}</td>
                  <td className="px-4 py-3 border capitalize">{app.role || 'user'}</td>
                  <td className="px-4 py-3 border space-x-2">
                    <button
                      onClick={() => handleAccept(app)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleReject(app._id, app.name)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageCandidates;









// import React, { useEffect, useState } from 'react';
// import useAxiosSecure from '../../hooks/useAxiosSecure';
// import useAuth from '../../hooks/useAuth';
// import Swal from 'sweetalert2';

// const ManageCandidates = () => {
//   const [axiosSecure] = useAxiosSecure();
//   const { user } = useAuth();
//   const [applications, setApplications] = useState([]);

//   // Load all applications
//   useEffect(() => {
//     axiosSecure.get('/applications') // your backend route
//       .then(res => {
//         setApplications(res.data);
//       })
//       .catch(err => console.error(err));
//   }, [axiosSecure]);

//   // Accept candidate
//   const handleAccept = async (applicant) => {
//     try {
//       // 1. Change user role to 'tour-guide'
//       await axiosSecure.patch(`/users/role/${applicant.email}`, { role: 'tour-guide' });

//       // 2. Delete application
//       await axiosSecure.delete(`/applications/${applicant._id}`);

//       // 3. Update UI
//       setApplications(prev => prev.filter(app => app._id !== applicant._id));

//       Swal.fire('Accepted!', `${applicant.name} is now a tour guide.`, 'success');
//     } catch (err) {
//       console.error(err);
//       Swal.fire('Error!', 'Something went wrong.', 'error');
//     }
//   };

//   // Reject candidate
//   const handleReject = async (id, name) => {
//     try {
//       await axiosSecure.delete(`/applications/${id}`);
//       setApplications(prev => prev.filter(app => app._id !== id));
//       Swal.fire('Rejected!', `${name}'s application removed.`, 'info');
//     } catch (err) {
//       console.error(err);
//       Swal.fire('Error!', 'Something went wrong.', 'error');
//     }
//   };

//   return (
//     <div className="p-6 max-w-6xl mx-auto">
//       <h2 className="text-2xl font-bold mb-4 text-center">Manage Candidates</h2>

//       {applications.length === 0 ? (
//         <p className="text-center text-gray-500">No applications found.</p>
//       ) : (
//         <div className="overflow-x-auto shadow rounded">
//           <table className="min-w-full bg-white border border-gray-200">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="px-4 py-2 border">#</th>
//                 <th className="px-4 py-2 border">Name</th>
//                 <th className="px-4 py-2 border">Email</th>
//                 <th className="px-4 py-2 border">Current Role</th>
//                 <th className="px-4 py-2 border">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {applications.map((app, index) => (
//                 <tr key={app._id} className="hover:bg-gray-50">
//                   <td className="px-4 py-2 border">{index + 1}</td>
//                   <td className="px-4 py-2 border">{app.name}</td>
//                   <td className="px-4 py-2 border">{app.email}</td>
//                   <td className="px-4 py-2 border capitalize">{app.role || 'user'}</td>
//                   <td className="px-4 py-2 border space-x-2">
//                     <button
//                       onClick={() => handleAccept(app)}
//                       className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
//                     >
//                       Accept
//                     </button>
//                     <button
//                       onClick={() => handleReject(app._id, app.name)}
//                       className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
//                     >
//                       Reject
//                     </button>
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

// export default ManageCandidates;
