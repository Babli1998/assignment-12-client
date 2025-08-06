

import React from 'react';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';

const AssignedTours = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: assignedTours = [], refetch } = useQuery({
    queryKey: ['assigned-tours', user?.email],
    queryFn: async () => {
      // const res = await axiosSecure.get(`/bookings/assigned/${user?.email}`);
      const res = await axiosSecure.get(`/tours/assign${user?.email}`);
      return res.data;
    }
  });

  const handleAccept = async (id) => {
    try {
      // const res = await axiosSecure.patch(`/tours/accept/${id}`);
      const res = await axiosSecure.patch(`/tours/${id}`);
      if (res.data.modifiedCount > 0) {
        Swal.fire('Success', 'Tour accepted!', 'success');
        refetch();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async (id) => {
    const confirm = await Swal.fire({
      title: 'Reject this tour?',
      text: 'Are you sure you want to reject this tour?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, reject it!'
    });
    if (confirm.isConfirmed) {
      try {
        // const res = await axiosSecure.patch(`/bookings/reject/${id}`);
        const res = await axiosSecure.patch(`/tours/${id}`);
        if (res.data.modifiedCount > 0) {
          Swal.fire('Rejected', 'Tour has been rejected.', 'success');
          refetch();
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="overflow-x-auto w-full">
      <h2 className="text-2xl font-bold mb-4 text-center">My Assigned Tours</h2>
      <table className="table w-full">
        <thead>
          <tr>
            <th>#</th>
            <th>Package</th>
            <th>Tourist</th>
            <th>Date</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {assignedTours.map((tour, index) => (
            <tr key={tour._id}>
              <td>{index + 1}</td>
              <td>{tour.package}</td>
              <td>{tour.touristName}</td>
              <td>{new Date(tour.date).toLocaleDateString()}</td>
              <td>${tour.price}</td>
              <td>
                <span
                  className={`badge ${
                    tour.status === 'pending'
                      ? 'badge-neutral'
                      : tour.status === 'in review'
                      ? 'badge-warning'
                      : tour.status === 'accepted'
                      ? 'badge-success'
                      : 'badge-error'
                  }`}
                >
                  {tour.status}
                </span>
              </td>
              <td className="flex gap-2">
                <button
                  className="btn btn-xs btn-success"
                  onClick={() => handleAccept(tour._id)}
                  disabled={tour.status !== 'in review'}
                >
                  Accept
                </button>
                <button
                  className="btn btn-xs btn-error"
                  onClick={() => handleReject(tour._id)}
                  disabled={tour.status !== 'in review'}
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {assignedTours.length === 0 && (
        <p className="text-center text-gray-500 mt-4">No assigned tours found.</p>
      )}
    </div>
  );
};

export default AssignedTours;






//mine

// // src/components/MyAssignedTours.jsx
// import { useEffect, useState } from "react";
// import Swal from "sweetalert2";

// const MyAssignedTours = ({ userEmail }) => {

// // const MyAssignedTours = ({ email }) => {
//   const [assignedTours, setAssignedTours] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [rejectId, setRejectId] = useState(null);

//   useEffect(() => {
//     // fetch(`https://server-tour.vercel.app/tours?guideEmail=${userEmail}`)

//     fetch(`https://server-tour.vercel.app/tours`)

//       .then((res) => res.json())
//       .then((data) => {
//         setAssignedTours(data);
//         setLoading(false);
//       });
//   }, [userEmail]);

//   // }, [email]);

//   const handleAccept = async (id) => {
//     const res = await fetch(`https://server-tour.vercel.app/tours/${id}`, {
//       method: "PATCH",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ status: "accepted" }),
//     });
//     const data = await res.json();
//     if (data.success) {
//       Swal.fire("Success", "Tour accepted", "success");
//       updateLocalStatus(id, "accepted");
//     } else {
//       Swal.fire("Error", data.message, "error");
//     }
//   };

//   const handleRejectConfirm = async () => {
//     const res = await fetch(`https://server-tour.vercel.app/tours/${rejectId}`, {
//       method: "PATCH",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ status: "rejected" }),
//     });
//     const data = await res.json();
//     if (data.success) {
//       Swal.fire("Rejected", "Tour has been rejected", "success");
//       updateLocalStatus(rejectId, "rejected");
//       setRejectId(null);
//       document.getElementById("reject_modal").close();
//     } else {
//       Swal.fire("Error", data.message, "error");
//     }
//   };

//   const updateLocalStatus = (id, newStatus) => {
//     const updated = assignedTours.map((tour) =>
//       tour._id === id ? { ...tour, status: newStatus } : tour
//     );
//     setAssignedTours(updated);
//   };

//   if (loading) {
//     return <div className="text-center mt-10">Loading tours...</div>;
//   }

//   return (
//     <div className="p-6">
//       <h2 className="text-3xl font-bold text-center mb-8">My Assigned Tours</h2>
//       <div className="overflow-x-auto">
//         <table className="table w-full bg-base-100 shadow rounded-lg">
//           <thead className="bg-primary text-white">
//             <tr>
//               <th>#</th>
//               <th>Package</th>
//               <th>Tourist</th>
//               <th>Date</th>
//               <th>Price</th>
//               <th>Status</th>
//               <th className="text-center">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {assignedTours.length === 0 ? (
//               <tr>
//                 <td colSpan="7" className="text-center py-6 text-gray-500">
//                   No assigned tours yet.
//                 </td>
//               </tr>
//             ) : (
//               assignedTours.map((tour, index) => (
//                 <tr key={tour._id} className="hover">
//                   <td>{index + 1}</td>
//                   <td>{tour.packageName}</td>
//                   <td>{tour.touristName}</td>
//                   <td>{tour.date}</td>
//                   <td>${tour.price}</td>
//                   <td>
//                     <span
//                       className={`badge capitalize ${
//                         tour.status === "pending"
//                           ? "badge-warning"
//                           : tour.status === "in-review"
//                           ? "badge-info"
//                           : tour.status === "accepted"
//                           ? "badge-success"
//                           : "badge-error"
//                       }`}
//                     >
//                       {tour.status}
//                     </span>
//                   </td>
//                   <td className="text-center space-x-2">
//                     <button
//                       className="btn btn-success btn-sm"
//                       disabled={tour.status !== "in-review"}
//                       onClick={() => handleAccept(tour._id)}
//                     >
//                       Accept
//                     </button>
//                     {tour.status === "in-review" && (
//                       <button
//                         className="btn btn-error btn-sm"
//                         onClick={() => {
//                           setRejectId(tour._id);
//                           document.getElementById("reject_modal").showModal();
//                         }}
//                       >
//                         Reject
//                       </button>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Reject Modal */}
//       <dialog id="reject_modal" className="modal">
//         <div className="modal-box">
//           <h3 className="font-bold text-lg text-red-600">Reject Tour</h3>
//           <p className="py-4">
//             Are you sure you want to reject this tour? This action cannot be undone.
//           </p>
//           <div className="modal-action">
//             <form method="dialog" className="flex gap-3">
//               <button className="btn" type="button" onClick={() => document.getElementById("reject_modal").close()}>
//                 Cancel
//               </button>
//               <button className="btn btn-error" type="button" onClick={handleRejectConfirm}>
//                 Yes, Reject
//               </button>
//             </form>
//           </div>
//         </div>
//       </dialog>
//     </div>
//   );
// };

// export default MyAssignedTours;



//level1/mine

// // src/components/MyAssignedTours.jsx
// import { useEffect, useState } from "react";
// import Swal from "sweetalert2";

// const MyAssignedTours = ({ userEmail }) => {

// // const MyAssignedTours = ({ email }) => {
//   const [assignedTours, setAssignedTours] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [rejectId, setRejectId] = useState(null);

//   useEffect(() => {
//     // fetch(`https://server-tour.vercel.app/tours?guideEmail=${userEmail}`)

//     fetch(`https://server-tour.vercel.app/tours`)

//       .then((res) => res.json())
//       .then((data) => {
//         setAssignedTours(data);
//         setLoading(false);
//       });
//   }, [userEmail]);

//   // }, [email]);

//   const handleAccept = async (id) => {
//     const res = await fetch(`https://server-tour.vercel.app/tours/${id}`, {
//       method: "PATCH",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ status: "accepted" }),
//     });
//     const data = await res.json();
//     if (data.success) {
//       Swal.fire("Success", "Tour accepted", "success");
//       updateLocalStatus(id, "accepted");
//     } else {
//       Swal.fire("Error", data.message, "error");
//     }
//   };

//   const handleRejectConfirm = async () => {
//     const res = await fetch(`https://server-tour.vercel.app/tours/${rejectId}`, {
//       method: "PATCH",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ status: "rejected" }),
//     });
//     const data = await res.json();
//     if (data.success) {
//       Swal.fire("Rejected", "Tour has been rejected", "success");
//       updateLocalStatus(rejectId, "rejected");
//       setRejectId(null);
//       document.getElementById("reject_modal").close();
//     } else {
//       Swal.fire("Error", data.message, "error");
//     }
//   };

//   const updateLocalStatus = (id, newStatus) => {
//     const updated = assignedTours.map((tour) =>
//       tour._id === id ? { ...tour, status: newStatus } : tour
//     );
//     setAssignedTours(updated);
//   };

//   if (loading) {
//     return <div className="text-center mt-10">Loading tours...</div>;
//   }

//   return (
//     <div className="p-6">
//       <h2 className="text-3xl font-bold text-center mb-8">My Assigned Tours</h2>
//       <div className="overflow-x-auto">
//         <table className="table w-full bg-base-100 shadow rounded-lg">
//           <thead className="bg-primary text-white">
//             <tr>
//               <th>#</th>
//               <th>Package</th>
//               <th>Tourist</th>
//               <th>Date</th>
//               <th>Price</th>
//               <th>Status</th>
//               <th className="text-center">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {assignedTours.length === 0 ? (
//               <tr>
//                 <td colSpan="7" className="text-center py-6 text-gray-500">
//                   No assigned tours yet.
//                 </td>
//               </tr>
//             ) : (
//               assignedTours.map((tour, index) => (
//                 <tr key={tour._id} className="hover">
//                   <td>{index + 1}</td>
//                   <td>{tour.packageName}</td>
//                   <td>{tour.touristName}</td>
//                   <td>{tour.date}</td>
//                   <td>${tour.price}</td>
//                   <td>
//                     <span
//                       className={`badge capitalize ${
//                         tour.status === "pending"
//                           ? "badge-warning"
//                           : tour.status === "in-review"
//                           ? "badge-info"
//                           : tour.status === "accepted"
//                           ? "badge-success"
//                           : "badge-error"
//                       }`}
//                     >
//                       {tour.status}
//                     </span>
//                   </td>
//                   <td className="text-center space-x-2">
//                     <button
//                       className="btn btn-success btn-sm"
//                       disabled={tour.status !== "in-review"}
//                       onClick={() => handleAccept(tour._id)}
//                     >
//                       Accept
//                     </button>
//                     {tour.status === "in-review" && (
//                       <button
//                         className="btn btn-error btn-sm"
//                         onClick={() => {
//                           setRejectId(tour._id);
//                           document.getElementById("reject_modal").showModal();
//                         }}
//                       >
//                         Reject
//                       </button>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Reject Modal */}
//       <dialog id="reject_modal" className="modal">
//         <div className="modal-box">
//           <h3 className="font-bold text-lg text-red-600">Reject Tour</h3>
//           <p className="py-4">
//             Are you sure you want to reject this tour? This action cannot be undone.
//           </p>
//           <div className="modal-action">
//             <form method="dialog" className="flex gap-3">
//               <button className="btn" type="button" onClick={() => document.getElementById("reject_modal").close()}>
//                 Cancel
//               </button>
//               <button className="btn btn-error" type="button" onClick={handleRejectConfirm}>
//                 Yes, Reject
//               </button>
//             </form>
//           </div>
//         </div>
//       </dialog>
//     </div>
//   );
// };

// export default MyAssignedTours;



//thik double
// // src/components/MyAssignedTours.jsx
// import { useEffect, useState } from "react";
// import Swal from "sweetalert2";

// const MyAssignedTours = ({ userEmail }) => {
//   const [assignedTours, setAssignedTours] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [rejectId, setRejectId] = useState(null);

//   useEffect(() => {
//     fetch(`https://server-tour.vercel.app/tours?guideEmail=${userEmail}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setAssignedTours(data);
//         setLoading(false);
//       });
//   }, [userEmail]);

//   const handleAccept = async (id) => {
//     const res = await fetch(`https://server-tour.vercel.app/tours/${id}`, {
//       method: "PATCH",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ status: "accepted" }),
//     });
//     const data = await res.json();
//     if (data.success) {
//       Swal.fire("Success", "Tour accepted", "success");
//       updateLocalStatus(id, "accepted");
//     } else {
//       Swal.fire("Error", data.message, "error");
//     }
//   };

//   const handleRejectConfirm = async () => {
//     const res = await fetch(`https://server-tour.vercel.app/tours/${rejectId}`, {
//       method: "PATCH",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ status: "rejected" }),
//     });
//     const data = await res.json();
//     if (data.success) {
//       Swal.fire("Rejected", "Tour has been rejected", "success");
//       updateLocalStatus(rejectId, "rejected");
//       setRejectId(null);
//       document.getElementById("reject_modal").close();
//     } else {
//       Swal.fire("Error", data.message, "error");
//     }
//   };

//   const updateLocalStatus = (id, newStatus) => {
//     const updated = assignedTours.map((tour) =>
//       tour._id === id ? { ...tour, status: newStatus } : tour
//     );
//     setAssignedTours(updated);
//   };

//   if (loading) {
//     return <div className="text-center mt-10">Loading tours...</div>;
//   }

//   return (
//     <div className="p-6">
//       <h2 className="text-3xl font-bold text-center mb-8">My Assigned Tours</h2>
//       <div className="overflow-x-auto">
//         <table className="table w-full bg-base-100 shadow rounded-lg">
//           <thead className="bg-primary text-white">
//             <tr>
//               <th>#</th>
//               <th>Package</th>
//               <th>Tourist</th>
//               <th>Date</th>
//               <th>Price</th>
//               <th>Status</th>
//               <th className="text-center">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {assignedTours.length === 0 ? (
//               <tr>
//                 <td colSpan="7" className="text-center py-6 text-gray-500">
//                   No assigned tours yet.
//                 </td>
//               </tr>
//             ) : (
//               assignedTours.map((tour, index) => (
//                 <tr key={tour._id} className="hover">
//                   <td>{index + 1}</td>
//                   <td>{tour.packageName}</td>
//                   <td>{tour.touristName}</td>
//                   <td>{tour.date}</td>
//                   <td>${tour.price}</td>
//                   <td>
//                     <span
//                       className={`badge capitalize ${
//                         tour.status === "pending"
//                           ? "badge-warning"
//                           : tour.status === "in-review"
//                           ? "badge-info"
//                           : tour.status === "accepted"
//                           ? "badge-success"
//                           : "badge-error"
//                       }`}
//                     >
//                       {tour.status}
//                     </span>
//                   </td>
//                   <td className="text-center space-x-2">
//                     <button
//                       className="btn btn-success btn-sm"
//                       disabled={tour.status !== "in-review"}
//                       onClick={() => handleAccept(tour._id)}
//                     >
//                       Accept
//                     </button>
//                     {tour.status === "in-review" && (
//                       <button
//                         className="btn btn-error btn-sm"
//                         onClick={() => {
//                           setRejectId(tour._id);
//                           document.getElementById("reject_modal").showModal();
//                         }}
//                       >
//                         Reject
//                       </button>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Reject Modal */}
//       <dialog id="reject_modal" className="modal">
//         <div className="modal-box">
//           <h3 className="font-bold text-lg text-red-600">Reject Tour</h3>
//           <p className="py-4">
//             Are you sure you want to reject this tour? This action cannot be undone.
//           </p>
//           <div className="modal-action">
//             <form method="dialog" className="flex gap-3">
//               <button className="btn" type="button" onClick={() => document.getElementById("reject_modal").close()}>
//                 Cancel
//               </button>
//               <button className="btn btn-error" type="button" onClick={handleRejectConfirm}>
//                 Yes, Reject
//               </button>
//             </form>
//           </div>
//         </div>
//       </dialog>
//     </div>
//   );
// };

// export default MyAssignedTours;



//thik 1
// import { useEffect, useState } from "react";
// import Swal from "sweetalert2";

// const MyAssignedTours = ({ userEmail }) => {
//   const [assignedTours, setAssignedTours] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [rejectId, setRejectId] = useState(null);

//   useEffect(() => {
//     // fetch(`/api/assigned-tours?guideEmail=${userEmail}`)
//     // fetch(`https://server-tour.vercel.app/tours?guideEmail=${userEmail}`)
    
//     fetch(`https://server-tour.vercel.app/tours?guideEmail=${userEmail}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setAssignedTours(data);
//         setLoading(false);
//       });
//   }, [userEmail]);

//   const handleAccept = async (id) => {
//     // const res = await fetch(`/assigned-tours/accept/${id}`, {

//     const res = await fetch(`https://server-tour.vercel.app/tours/${id}`, {
//       method: "PATCH",
//     });
//     const data = await res.json();
//     if (data.success) {
//       Swal.fire("Success", "Tour accepted", "success");
//       updateLocalStatus(id, "accepted");
//     } else {
//       Swal.fire("Error", data.message, "error");
//     }
//   };

//   const handleRejectConfirm = async () => {
//     // const res = await fetch(`/assigned-tours/reject/${rejectId}`, {

//     const res = await fetch(`https://server-tour.vercel.app/tours/${rejectId}`, {
//       method: "PATCH",
//     });
//     const data = await res.json();
//     if (data.success) {
//       Swal.fire("Rejected", "Tour has been rejected", "success");
//       updateLocalStatus(rejectId, "rejected");
//       setRejectId(null);
//       document.getElementById("reject_modal").close();
//     } else {
//       Swal.fire("Error", data.message, "error");
//     }
//   };

//   const updateLocalStatus = (id, newStatus) => {
//     const updated = assignedTours.map((tour) =>
//       tour._id === id ? { ...tour, status: newStatus } : tour
//     );
//     setAssignedTours(updated);
//   };

//   if (loading) {
//     return <div className="text-center mt-10">Loading tours...</div>;
//   }

//   return (
//     <div className="p-6">
//       <h2 className="text-3xl font-bold text-center mb-8">My Assigned Tours</h2>
//       <div className="overflow-x-auto">
//         <table className="table w-full bg-base-100 shadow rounded-lg">
//           <thead className="bg-primary text-white">
//             <tr>
//               <th>#</th>
//               <th>Package</th>
//               <th>Tourist</th>
//               <th>Date</th>
//               <th>Price</th>
//               <th>Status</th>
//               <th className="text-center">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {assignedTours.length === 0 ? (
//               <tr>
//                 <td colSpan="7" className="text-center py-6 text-gray-500">
//                   No assigned tours yet.
//                 </td>
//               </tr>
//             ) : (
//               assignedTours.map((tour, index) => (
//                 <tr key={tour._id} className="hover">
//                   <td>{index + 1}</td>
//                   <td>{tour.packageName}</td>
//                   <td>{tour.touristName}</td>
//                   <td>{tour.date}</td>
//                   <td>${tour.price}</td>
//                   <td>
//                     <span
//                       className={`badge capitalize ${
//                         tour.status === "pending"
//                           ? "badge-warning"
//                           : tour.status === "in-review"
//                           ? "badge-info"
//                           : tour.status === "accepted"
//                           ? "badge-success"
//                           : "badge-error"
//                       }`}
//                     >
//                       {tour.status}
//                     </span>
//                   </td>
//                   <td className="text-center space-x-2">
//                     <button
//                       className="btn btn-success btn-sm"
//                       disabled={tour.status !== "in-review"}
//                       onClick={() => handleAccept(tour._id)}
//                     >
//                       Accept
//                     </button>
//                     {tour.status === "in-review" && (
//                       <button
//                         className="btn btn-error btn-sm"
//                         onClick={() => {
//                           setRejectId(tour._id);
//                           document.getElementById("reject_modal").showModal();
//                         }}
//                       >
//                         Reject
//                       </button>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Reject Modal */}
//       <dialog id="reject_modal" className="modal">
//         <div className="modal-box">
//           <h3 className="font-bold text-lg text-red-600">Reject Tour</h3>
//           <p className="py-4">
//             Are you sure you want to reject this tour? This action cannot be undone.
//           </p>
//           <div className="modal-action">
//             <form method="dialog" className="flex gap-3">
//               <button className="btn" type="button" onClick={() => document.getElementById("reject_modal").close()}>
//                 Cancel
//               </button>
//               <button className="btn btn-error" type="button" onClick={handleRejectConfirm}>
//                 Yes, Reject
//               </button>
//             </form>
//           </div>
//         </div>
//       </dialog>
//     </div>
//   );
// };

// export default MyAssignedTours;




// // import React from 'react';

// // const MyAssignedTours = () => {
// //     return (
// //         <div>
            
// //         </div>
// //     );
// // };

// // export default MyAssignedTours;