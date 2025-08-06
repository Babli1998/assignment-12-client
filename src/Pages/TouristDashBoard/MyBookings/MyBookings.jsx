

import { useQuery } from '@tanstack/react-query';
import React from 'react';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import BookingCongrats from '../../../Component/Challenge/BookingCongrats';

const MyBookings = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const { data: bookings = [], refetch, isLoading } = useQuery({
    queryKey: ['my-bookings', user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/my-bookings?email=${user?.email}`);

      // const res = await axiosSecure.get(`/tours?email=${user?.email}`);
      return res.data;
    },
  });
  console.log(bookings)

  const handleCancel = async (id) => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: 'This booking will be permanently deleted!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, cancel it',
      cancelButtonText: 'Keep',
      confirmButtonColor: '#e11d48',
      cancelButtonColor: '#6b7280',
    });

    if (confirm.isConfirmed) {
      try {
       
        
        const res = await axiosSecure.delete(`/tours/${id}`);
        if (res.data.deletedCount) {
          Swal.fire({
            title: 'Cancelled!',
            text: 'Your booking has been cancelled.',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false,
          });
          refetch();
        }
      } catch (err) {
        Swal.fire('Error', err.message || 'Failed to cancel booking', 'error');
      }
    }
  };

  const handlePay = (id) => {
    navigate(`/dashboard/payment/${id}`);
    // navigate(`/payment/${id}`);
  };

  const formatDate = (iso) => {
    return new Date(iso).toLocaleString();
  };

  if (isLoading) {
    return <div className="text-center py-10">Loading your bookings...</div>;
  }

  return (
    <div className="overflow-x-auto shadow-md rounded-xl">
      <BookingCongrats></BookingCongrats>
      <h1 className="text-3xl font-bold text-center text-orange-500 mb-6">My Bookings</h1>
      <table className="table table-zebra w-full">
        <thead className="bg-base-200 text-base font-semibold">
          <tr>
            <th>Package</th>
            <th>Guide</th>
            <th>Date</th>
            <th>Price</th>
            <th>PackageName</th>
            <th>Status</th>
            <th>Tracking ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking._id}>
              {/* <td className="max-w-[180px] truncate">{booking.package}</td> */}

              <td className="max-w-[180px] truncate">{booking.packageName}</td>
              
              <td className="capitalize">{booking.guide}</td>



              {/* <td className="capitalize">{booking.name}</td> */}
              {/* <td className="capitalize">{booking.tourGuideName}</td> */}
              
              <td>{formatDate(booking.date)}</td>
              {/* <td>৳{booking.price}</td> */}

              <td>৳{booking.tourPrice}</td>

              <td>{booking.packageName}</td>
              <td>
                <span className={`badge px-3 py-1 text-white ${
                  booking.status === 'accepted' ? 'bg-green-500' :
                  booking.status === 'in review' ? 'bg-yellow-500' :
                  booking.status === 'rejected' ? 'bg-red-500' :
                  'bg-gray-500'
                }`}>
                  {booking.status}
                </span>
              </td>
              <td className="text-sm text-gray-700 font-mono">
                {booking.trackingId ? booking.trackingId : 'Tracking pending'}
              </td>



                    

              <td className="space-x-2">
                {booking.payment_status === 'unpaid' && booking.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handlePay(booking._id)}
                      className="btn btn-xs btn-primary"
                    >
                      Pay
                    </button>
                    <button
                      onClick={() => handleCancel(booking._id)}
                      className="btn btn-xs btn-error"
                    >
                      Cancel
                    </button>
                  </>
                )}
                {booking.payment_status === 'paid' && (
                  <span className="text-sm text-green-600 font-semibold">Paid</span>
                )}
              </td>
            </tr>
          ))}
          {bookings.length === 0 && (
            <tr>
              <td colSpan="7" className="text-center text-gray-500 py-6">
                No bookings found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MyBookings;






//admyparcel

// import { useQuery } from '@tanstack/react-query';
// import React from 'react';
// import useAuth from '../../../hooks/useAuth';

// import Swal from 'sweetalert2';
// import { useNavigate } from 'react-router';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const MyParcels = () => {
//     const { user } = useAuth();
//     const axiosSecure = useAxiosSecure();
//     const navigate = useNavigate();

//     const { data: parcels = [], refetch } = useQuery({
//         queryKey: ['my-parcels', user.email],
//         queryFn: async () => {
//             const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//             return res.data;
//         }
//     })

//     console.log(parcels);

//     const handleView = (id) => {
//         console.log("View parcel", id);
//         // You could open a modal or navigate to a detail page
//     };

//     const handlePay = (id) => {
//         console.log("Proceed to payment for", id);
//         // navigate(`/dashboard/payment/${id}`)
//         navigate(`payment/${id}`)
//     };

//     const handleDelete = async (id) => {
//         const confirm = await Swal.fire({
//             title: "Are you sure?",
//             text: "This parcel will be permanently deleted!",
//             icon: "warning",
//             showCancelButton: true,
//             confirmButtonText: "Yes, delete it",
//             cancelButtonText: "Cancel",
//             confirmButtonColor: "#e11d48", // red-600
//             cancelButtonColor: "#6b7280",  // gray-500
//         });
//         if (confirm.isConfirmed) {
//             try {

//                 axiosSecure.delete(`/tours/${id}`)
//                     .then(res => {
//                         console.log(res.data);
//                         if (res.data.deletedCount) {
//                             Swal.fire({
//                                 title: "Deleted!",
//                                 text: "Parcel has been deleted.",
//                                 icon: "success",
//                                 timer: 1500,
//                                 showConfirmButton: false,
//                             });
//                         }
//                         refetch();
//                     })


//             } catch (err) {
//                 Swal.fire("Error", err.message || "Failed to delete parcel", "error");
//             }
//         }
//     };

//     const formatDate = (iso) => {
//         return new Date(iso).toLocaleString(); // Format: "6/22/2025, 3:11:31 AM"
//     };

//     return (
//         <div className="overflow-x-auto shadow-md rounded-xl">
//             <table className="table table-zebra w-full">
//                 <thead className="bg-base-200 text-base font-semibold">
//                     <tr>
//                         <th>#</th>
//                         <th>Title</th>
//                         <th>Type</th>
//                         <th>Created At</th>
//                         <th>Cost</th>
//                         <th>Payment</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {parcels.map((parcel, index) => (
//                         <tr key={parcel._id}>
//                             <td>{index + 1}</td>
//                             <td className="max-w-[180px] truncate">{parcel.title}</td>
//                             <td className="capitalize">{parcel.type}</td>
//                             <td>{formatDate(parcel.creation_date)}</td>
//                             <td>৳{parcel.cost}</td>
//                             <td>
//                                 <span
//                                     className={`badge ${parcel.payment_status === "paid"
//                                         ? "badge-success"
//                                         : "badge-error"
//                                         }`}
//                                 >
//                                     {parcel.payment_status}
//                                 </span>
//                             </td>
//                             <td className="space-x-2">
//                                 <button
//                                     onClick={() => handleView(parcel._id)}
//                                     className="btn btn-xs btn-outline"
//                                 >
//                                     View
//                                 </button>
//                                 {parcel.payment_status === "unpaid" && (
//                                     <button
//                                         onClick={() => handlePay(parcel._id)}
//                                         className="btn btn-xs btn-primary text-black"
//                                     >
//                                         Pay
//                                     </button>
//                                 )}
//                                 <button
//                                     onClick={() => handleDelete(parcel._id)}
//                                     className="btn btn-xs btn-error"
//                                 >
//                                     Delete
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                     {parcels.length === 0 && (
//                         <tr>
//                             <td colSpan="6" className="text-center text-gray-500 py-6">
//                                 No parcels found.
//                             </td>
//                         </tr>
//                     )}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default MyParcels;

//admyparcelend




// import { useQuery } from '@tanstack/react-query';
// import React from 'react';
// import Swal from 'sweetalert2';
// import { useNavigate } from 'react-router';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import BookingCongrats from '../../../Component/Challenge/BookingCongrats';

// const MyBookings = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const navigate = useNavigate();

//   const { data: bookings = [], refetch, isLoading } = useQuery({
//     queryKey: ['my-bookings', user?.email],
//     enabled: !!user?.email,
//     queryFn: async () => {
//       // const res = await axiosSecure.get(`/my-bookings?email=${user?.email}`);

//       const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//       return res.data;
//     },
//   });
//   console.log(bookings)

//   const handleCancel = async (id) => {
//     const confirm = await Swal.fire({
//       title: 'Are you sure?',
//       text: 'This booking will be permanently deleted!',
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonText: 'Yes, cancel it',
//       cancelButtonText: 'Keep',
//       confirmButtonColor: '#e11d48',
//       cancelButtonColor: '#6b7280',
//     });

//     if (confirm.isConfirmed) {
//       try {
//         // const res = await axiosSecure.delete(`/my-bookings/${id}`);
        
//         const res = await axiosSecure.delete(`/tours/${id}`);
//         if (res.data.deletedCount) {
//           Swal.fire({
//             title: 'Cancelled!',
//             text: 'Your booking has been cancelled.',
//             icon: 'success',
//             timer: 1500,
//             showConfirmButton: false,
//           });
//           refetch();
//         }
//       } catch (err) {
//         Swal.fire('Error', err.message || 'Failed to cancel booking', 'error');
//       }
//     }
//   };

//   const handlePay = (id) => {
//     // navigate(`/dashboard/payment/${id}`);
//     navigate(`/payment/${id}`);
//   };

//   const formatDate = (iso) => {
//     return new Date(iso).toLocaleString();
//   };

//   if (isLoading) {
//     return <div className="text-center py-10">Loading your bookings...</div>;
//   }

//   return (
//     <div className="overflow-x-auto shadow-md rounded-xl">
//       <BookingCongrats></BookingCongrats>
//       <h1 className="text-3xl font-bold text-center text-orange-500 mb-6">My Bookings</h1>
//       <table className="table table-zebra w-full">
//         <thead className="bg-base-200 text-base font-semibold">
//           <tr>
//             <th>Package</th>
//             <th>Guide</th>
//             <th>Date</th>
//             <th>Price</th>
//             <th>PackageName</th>
//             <th>Status</th>
//             <th>Tracking ID</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {bookings.map((booking) => (
//             <tr key={booking._id}>
//               {/* <td className="max-w-[180px] truncate">{booking.package}</td> */}

//               <td className="max-w-[180px] truncate">{booking.packageName}</td>
              
//               <td className="capitalize">{booking.guide}</td>

//               {/* <td className="capitalize">{booking.name}</td> */}

//               {/* <td className="capitalize">{booking.tourGuideName}</td> */}
              
//               <td>{formatDate(booking.date)}</td>
//               {/* <td>৳{booking.price}</td> */}

//               <td>৳{booking.tourPrice}</td>

//               <td>{booking.packageName}</td>
//               <td>
//                 <span className={`badge px-3 py-1 text-white ${
//                   booking.status === 'accepted' ? 'bg-green-500' :
//                   booking.status === 'in review' ? 'bg-yellow-500' :
//                   booking.status === 'rejected' ? 'bg-red-500' :
//                   'bg-gray-500'
//                 }`}>
//                   {booking.status}
//                 </span>
//               </td>
//               <td className="text-sm text-gray-700 font-mono">
//                 {booking.trackingId ? booking.trackingId : 'Tracking pending'}
//               </td>



                    

//               <td className="space-x-2">
//                 {booking.payment_status === 'unpaid' && booking.status === 'pending' && (
//                   <>
//                     <button
//                       onClick={() => handlePay(booking._id)}
//                       className="btn btn-xs btn-primary"
//                     >
//                       Pay
//                     </button>
//                     <button
//                       onClick={() => handleCancel(booking._id)}
//                       className="btn btn-xs btn-error"
//                     >
//                       Cancel
//                     </button>
//                   </>
//                 )}
//                 {booking.payment_status === 'paid' && (
//                   <span className="text-sm text-green-600 font-semibold">Paid</span>
//                 )}
//               </td>
//             </tr>
//           ))}
//           {bookings.length === 0 && (
//             <tr>
//               <td colSpan="7" className="text-center text-gray-500 py-6">
//                 No bookings found.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default MyBookings;






//confetti



// import { useQuery } from '@tanstack/react-query';
// import React from 'react';
// import Swal from 'sweetalert2';
// import { useNavigate } from 'react-router';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import BookingCongrats from '../../../Component/Challenge/BookingCongrats';

// const MyBookings = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const navigate = useNavigate();

//   const { data: bookings = [], refetch, isLoading } = useQuery({
//     queryKey: ['my-bookings', user?.email],
//     enabled: !!user?.email,
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/my-bookings?email=${user?.email}`);
//       return res.data;
//     },
//   });









//   const handleCancel = async (id) => {
//     const confirm = await Swal.fire({
//       title: 'Are you sure?',
//       text: 'This booking will be permanently deleted!',
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonText: 'Yes, cancel it',
//       cancelButtonText: 'Keep',
//       confirmButtonColor: '#e11d48',
//       cancelButtonColor: '#6b7280',
//     });

//     if (confirm.isConfirmed) {
//       try {
//         const res = await axiosSecure.delete(`/tours/${id}`);
//         if (res.data.deletedCount) {
//           Swal.fire({
//             title: 'Cancelled!',
//             text: 'Your booking has been cancelled.',
//             icon: 'success',
//             timer: 1500,
//             showConfirmButton: false,
//           });
//           refetch();
//         }
//       } catch (err) {
//         Swal.fire('Error', err.message || 'Failed to cancel booking', 'error');
//       }
//     }
//   };

//   const handlePay = (id) => {
//     navigate(`/payment/${id}`);
//   };

//   const formatDate = (iso) => {
//     return new Date(iso).toLocaleString();
//   };

//   if (isLoading) {
//     return <div className="text-center py-10">Loading your bookings...</div>;
//   }

//   return (
//     <div className="overflow-x-auto shadow-md rounded-xl p-6">
//       {/* 🎉 Show Confetti if 3+ bookings */}
//       {/* <BookingCongrats /> */}

//       <h1 className="text-3xl font-bold text-center text-orange-500 mb-6">
//         My Bookings
//       </h1>

//       {bookings.length === 0 ? (
//         <p className="text-center text-gray-500 py-6">No bookings found yet.</p>
//       ) : (
//         <table className="table table-zebra w-full">
//           <thead className="bg-base-200 text-base font-semibold">
//             <tr>
//               <th>Package</th>
//               <th>Guide</th>
//               <th>Date</th>
//               <th>Price</th>
//               <th>Package Name</th>
//               <th>Status</th>
//               <th>Tracking ID</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {bookings.map((booking) => (
//               <tr key={booking._id}>
//                 <td className="max-w-[180px] truncate">{booking.packageName}</td>
//                 <td className="capitalize">{booking.guide}</td>
//                 <td>{formatDate(booking.date)}</td>
//                 <td>৳{booking.tourPrice}</td>
//                 <td>{booking.packageName}</td>
//                 <td>
//                   <span
//                     className={`badge px-3 py-1 text-white ${
//                       booking.status === 'accepted'
//                         ? 'bg-green-500'
//                         : booking.status === 'in review'
//                         ? 'bg-yellow-500'
//                         : booking.status === 'rejected'
//                         ? 'bg-red-500'
//                         : 'bg-gray-500'
//                     }`}
//                   >
//                     {booking.status}
//                   </span>
//                 </td>
//                 <td className="text-sm text-gray-700 font-mono">
//                   {booking.trackingId ? booking.trackingId : 'Tracking pending'}
//                 </td>
//                 <td className="space-x-2">
//                   {booking.payment_status === 'unpaid' &&
//                   booking.status === 'pending' ? (
//                     <>
//                       <button
//                         onClick={() => handlePay(booking._id)}
//                         className="btn btn-xs btn-primary"
//                       >
//                         Pay
//                       </button>
//                       <button
//                         onClick={() => handleCancel(booking._id)}
//                         className="btn btn-xs btn-error"
//                       >
//                         Cancel
//                       </button>
//                     </>
//                   ) : booking.payment_status === 'paid' ? (
//                     <span className="text-sm text-green-600 font-semibold">
//                       Paid
//                     </span>
//                   ) : null}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default MyBookings;





















//step3
// import { useQuery } from '@tanstack/react-query';
// import React from 'react';
// import Swal from 'sweetalert2';
// import { useNavigate } from 'react-router';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const MyBookings = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const navigate = useNavigate();

//   const { data: bookings = [], refetch, isLoading } = useQuery({
//     queryKey: ['my-bookings', user?.email],
//     enabled: !!user?.email,
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/my-bookings?email=${user?.email}`);

//       // const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//       return res.data;
//     },
//   });
//   console.log(bookings)

//   const handleCancel = async (id) => {
//     const confirm = await Swal.fire({
//       title: 'Are you sure?',
//       text: 'This booking will be permanently deleted!',
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonText: 'Yes, cancel it',
//       cancelButtonText: 'Keep',
//       confirmButtonColor: '#e11d48',
//       cancelButtonColor: '#6b7280',
//     });

//     if (confirm.isConfirmed) {
//       try {
//         // const res = await axiosSecure.delete(`/my-bookings/${id}`);
//         const res = await axiosSecure.delete(`/tours/${id}`);
//         if (res.data.deletedCount) {
//           Swal.fire({
//             title: 'Cancelled!',
//             text: 'Your booking has been cancelled.',
//             icon: 'success',
//             timer: 1500,
//             showConfirmButton: false,
//           });
//           refetch();
//         }
//       } catch (err) {
//         Swal.fire('Error', err.message || 'Failed to cancel booking', 'error');
//       }
//     }
//   };

//   const handlePay = (id) => {
//     // navigate(`/dashboard/payment/${id}`);
//     navigate(`/payment/${id}`);
//   };

//   const formatDate = (iso) => {
//     return new Date(iso).toLocaleString();
//   };

//   if (isLoading) {
//     return <div className="text-center py-10">Loading your bookings...</div>;
//   }

//   return (
//     <div className="overflow-x-auto shadow-md rounded-xl">
//       <h1 className="text-3xl font-bold text-center text-orange-500 mb-6">My Bookings</h1>
//       <table className="table table-zebra w-full">
//         <thead className="bg-base-200 text-base font-semibold">
//           <tr>
//             <th>Package</th>
//             <th>Guide</th>
//             <th>Date</th>
//             <th>Price</th>
//             <th>Status</th>
//             <th>Tracking ID</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {bookings.map((booking) => (
//             <tr key={booking._id}>
//               <td className="max-w-[180px] truncate">{booking.package}</td>
              
//               {/* <td className="capitalize">{booking.guide}</td> */}
//               <td className="capitalize">{booking.name}</td>
//               <td>{formatDate(booking.date)}</td>
//               <td>৳{booking.price}</td>
//               <td>
//                 <span className={`badge px-3 py-1 text-white ${
//                   booking.status === 'accepted' ? 'bg-green-500' :
//                   booking.status === 'in review' ? 'bg-yellow-500' :
//                   booking.status === 'rejected' ? 'bg-red-500' :
//                   'bg-gray-500'
//                 }`}>
//                   {booking.status}
//                 </span>
//               </td>
//               <td className="text-sm text-gray-700 font-mono">
//                 {booking.trackingId ? booking.trackingId : 'Tracking pending'}
//               </td>
//               <td className="space-x-2">
//                 {booking.payment_status === 'unpaid' && booking.status === 'pending' && (
//                   <>
//                     <button
//                       onClick={() => handlePay(booking._id)}
//                       className="btn btn-xs btn-primary"
//                     >
//                       Pay
//                     </button>
//                     <button
//                       onClick={() => handleCancel(booking._id)}
//                       className="btn btn-xs btn-error"
//                     >
//                       Cancel
//                     </button>
//                   </>
//                 )}
//                 {booking.payment_status === 'paid' && (
//                   <span className="text-sm text-green-600 font-semibold">Paid</span>
//                 )}
//               </td>
//             </tr>
//           ))}
//           {bookings.length === 0 && (
//             <tr>
//               <td colSpan="7" className="text-center text-gray-500 py-6">
//                 No bookings found.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default MyBookings;





//thik module

// import { useQuery } from '@tanstack/react-query';
// import React from 'react';

// import Swal from 'sweetalert2';
// import { useNavigate } from 'react-router';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const MyBookings = () => {
//     const { user } = useAuth();
//     const axiosSecure = useAxiosSecure();
//     const navigate = useNavigate();

//     // const { data: bookings = [], refetch } = useQuery({
//     //     queryKey: ['my-bookings', user.email],
//     //     queryFn: async () => {
//     //         // const res = await axiosSecure.get(`/tours?email=${user.email}`);
//     //         const res = await axiosSecure.get(`/tours?email=${user.email}`);
//     //         return res.data;
//     //     }
//     // })

// const { data: bookings = [], refetch, isLoading } = useQuery({
//   queryKey: ['my-bookings', user?.email],
//   enabled: !!user?.email,
//   queryFn: async () => {
//     //cut
//     // const res = await axiosSecure.get(`/tours?email=${user?.email}`);

//     const res = await axiosSecure.get(`/my-bookings?email=${user?.email}`);

//     // const res = await axiosSecure.get(`/guides?email=${user?.email}`);
//     return res.data;
//   },
// });

// if (isLoading) {
//   return <div className="text-center py-10">Loading your bookings...</div>;
// }
//     console.log(bookings);

//     const handleView = (id) => {
//         console.log("View booking", id);
//         // You could open a modal or navigate to a detail page
//     };

//     const handlePay = (id) => {
//         console.log("Proceed to payment for", id);

//         // navigate(`/dashboard/payment/${id}`)
//         navigate(`/payment/${id}`)
//     };

//     const handleDelete = async (id) => {
//         const confirm = await Swal.fire({
//             title: "Are you sure?",
//             text: "This booking will be permanently deleted!",
//             icon: "warning",
//             showCancelButton: true,
//             confirmButtonText: "Yes, delete it",
//             cancelButtonText: "Cancel",
//             confirmButtonColor: "#e11d48", // red-600
//             cancelButtonColor: "#6b7280",  // gray-500
//         });
//         if (confirm.isConfirmed) {
//             try {

//                 axiosSecure.delete(`/tours/${id}`)

//                 // axiosSecure.delete(`/guides/${id}`)
//                     //addmine
              

//                        //addmine end
//                     .then(res => {
//                         console.log(res.data);
//                         if (res.data.deletedCount) {
//                             Swal.fire({
//                                 title: "Deleted!",
//                                 text: "booking has been deleted.",
//                                 icon: "success",
//                                 timer: 1500,
//                                 showConfirmButton: false,
//                             });
//                         }
//                         refetch();
//                     })


//             } catch (err) {
//                 Swal.fire("Error", err.message || "Failed to delete booking", "error");
//             }
//         }
//     };

//     const formatDate = (iso) => {
//         return new Date(iso).toLocaleString(); // Format: "6/22/2025, 3:11:31 AM"
//     };

//     return (
//         <div className="overflow-x-auto shadow-md rounded-xl">
//           <h1 className='text-5xl text-orange-500'>My Bookings</h1>


//             <table className="table table-zebra w-full">
//                 <thead className="bg-base-200 text-base font-semibold">
//                     <tr>
                       
//                                 <th>Traking ID</th>
//                                 <th>Package</th>
//                                 {/* name */}
//                                 <th>Guide</th>
//                                <th>Date</th>
//                                <th>Price</th>
//                                <th>Cost</th>
//                                <th>Status</th>
//                                <th>Actions</th>

//                     </tr>
//                 </thead>
//                 <tbody>
//                     {bookings.map((booking, index) => (
//                         <tr key={booking._id}>


//                             <td>{index + 1}</td>

//                             <td className="max-w-[180px] truncate">{booking.pakage}</td>
//                                 <td className="capitalize">{booking.name}</td>
//                                    <td>{formatDate(booking.date)}</td>
//                                         {/* <td>৳{booking.cost}</td> */}
                                             
//                             {/* <td className="max-w-[180px] truncate">{booking.packageId}</td> */}
//                             {/* <td className="capitalize">{booking.guide}</td> */}
                          
//                             <td className="capitalize">{booking.packageId}</td>
                        
                           
                          
//                             {/* <td>{formatDate(booking.creation_date)}</td> */}
//                             <td className="capitalize">{booking.title}</td> 
                           

                     
                           
                       
//                             <td>
//                                 <span
//                                     className={`badge ${booking.payment_status === "paid"
//                                         ? "badge-success"
//                                         : "badge-error"
//                                         }`}
//                                 >
//                                     {booking.payment_status}
//                                 </span>
//                             </td>
//                             <td className="space-x-2">
//                                 <button
//                                     onClick={() => handleView(booking._id)}
//                                     className="btn btn-xs btn-outline"
//                                 >
//                                     View
//                                 </button>
//                               {/* //next add */}

                                   
//                                 {booking.payment_status === "unpaid" && (
//                                     <button
//                                         onClick={() => handlePay(booking._id)}
//                                         className="btn btn-xs btn-primary text-black"
//                                     >
//                                         Pay
//                                     </button>
//                                 )}
                             
//                                 <button
//                                     onClick={() => handleDelete(booking._id)}
//                                     className="btn btn-xs btn-error"
//                                 >
//                                     Delete
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                     {bookings.length === 0 && (
//                         <tr>
//                             <td colSpan="6" className="text-center text-gray-500 py-6">
//                                 No booking found.
//                             </td>
//                         </tr>
//                     )}
//                 </tbody>
//             </table>


            
//         </div>
//     );
// };

// export default MyBookings;




//chat/thik
// import { useQuery } from '@tanstack/react-query';
// import React from 'react';
// import Swal from 'sweetalert2';
// import { useNavigate } from 'react-router';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const MyBookings = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const navigate = useNavigate();

//   const { data: bookings = [], refetch, isLoading } = useQuery({
//     queryKey: ['my-bookings', user?.email],
//     enabled: !!user?.email,
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/my-bookings?email=${user?.email}`);
//       return res.data;
//     },
//   });

//   const handleCancel = async (id) => {
//     const confirm = await Swal.fire({
//       title: 'Are you sure?',
//       text: 'This booking will be permanently deleted!',
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonText: 'Yes, cancel it',
//       cancelButtonText: 'Keep',
//       confirmButtonColor: '#e11d48',
//       cancelButtonColor: '#6b7280',
//     });

//     if (confirm.isConfirmed) {
//       try {
//         const res = await axiosSecure.delete(`/my-bookings/${id}`);
//         if (res.data.deletedCount) {
//           Swal.fire({
//             title: 'Cancelled!',
//             text: 'Your booking has been cancelled.',
//             icon: 'success',
//             timer: 1500,
//             showConfirmButton: false,
//           });
//           refetch();
//         }
//       } catch (err) {
//         Swal.fire('Error', err.message || 'Failed to cancel booking', 'error');
//       }
//     }
//   };

//   const handlePay = (id) => {
//     navigate(`/dashboard/payment/${id}`);
//   };

//   const formatDate = (iso) => {
//     return new Date(iso).toLocaleString();
//   };

//   if (isLoading) {
//     return <div className="text-center py-10">Loading your bookings...</div>;
//   }

//   return (
//     <div className="overflow-x-auto shadow-md rounded-xl">
//       <h1 className="text-3xl font-bold text-center text-orange-500 mb-6">My Bookings</h1>
//       <table className="table table-zebra w-full">
//         <thead className="bg-base-200 text-base font-semibold">
//           <tr>
//             <th>Package</th>
//             <th>Guide</th>
//             <th>Date</th>
//             <th>Price</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {bookings.map((booking) => (
//             <tr key={booking._id}>
//               <td className="max-w-[180px] truncate">{booking.package}</td>
//               <td className="capitalize">{booking.guide}</td>
//               <td>{formatDate(booking.date)}</td>
//               <td>৳{booking.price}</td>
//               <td>
//                 <span className={`badge px-3 py-1 text-white ${
//                   booking.status === 'accepted' ? 'bg-green-500' :
//                   booking.status === 'in review' ? 'bg-yellow-500' :
//                   booking.status === 'rejected' ? 'bg-red-500' :
//                   'bg-gray-500'
//                 }`}>
//                   {booking.status}
//                 </span>
//               </td>
//               <td className="space-x-2">
//                 {booking.payment_status === 'unpaid' && booking.status === 'pending' && (
//                   <>
//                     <button
//                       onClick={() => handlePay(booking._id)}
//                       className="btn btn-xs btn-primary"
//                     >
//                       Pay
//                     </button>
//                     <button
//                       onClick={() => handleCancel(booking._id)}
//                       className="btn btn-xs btn-error"
//                     >
//                       Cancel
//                     </button>
//                   </>
//                 )}
//                 {booking.payment_status === 'paid' && (
//                   <span className="text-sm text-green-600 font-semibold">Paid</span>
//                 )}
//               </td>
//             </tr>
//           ))}
//           {bookings.length === 0 && (
//             <tr>
//               <td colSpan="6" className="text-center text-gray-500 py-6">
//                 No bookings found.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default MyBookings;




//chat copy
// import { useQuery } from '@tanstack/react-query';
// import React from 'react';
// import Swal from 'sweetalert2';
// import { useNavigate } from 'react-router-dom';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const MyBookings = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const navigate = useNavigate();

//   const { data: bookings = [], refetch, isLoading } = useQuery({
//     queryKey: ['my-bookings', user?.email],
//     enabled: !!user?.email,
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/my-bookings?email=${user?.email}`);
//       return res.data;
//     },
//   });

//   const handlePay = (id) => {
//     navigate(`/dashboard/payment/${id}`);
//   };

//   const handleDelete = async (id) => {
//     const confirm = await Swal.fire({
//       title: 'Are you sure?',
//       text: 'This booking will be permanently deleted!',
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonText: 'Yes, delete it',
//       cancelButtonText: 'Cancel',
//       confirmButtonColor: '#e11d48',
//       cancelButtonColor: '#6b7280',
//     });

//     if (confirm.isConfirmed) {
//       try {
//         const res = await axiosSecure.delete(`/bookings/${id}`);
//         if (res.data.deletedCount) {
//           Swal.fire({
//             title: 'Deleted!',
//             text: 'Booking has been deleted.',
//             icon: 'success',
//             timer: 1500,
//             showConfirmButton: false,
//           });
//           refetch();
//         }
//       } catch (err) {
//         Swal.fire('Error', err.message || 'Failed to delete booking', 'error');
//       }
//     }
//   };

//   const formatDate = (iso) => {
//     return new Date(iso).toLocaleString();
//   };

//   if (isLoading) {
//     return <div className="text-center py-10">Loading your bookings...</div>;
//   }

//   return (
//     <div className="overflow-x-auto shadow-md rounded-xl">
//       <h1 className="text-5xl text-orange-500 mb-6">My Bookings</h1>
//       <table className="table table-zebra w-full">
//         <thead className="bg-base-200 text-base font-semibold">
//           <tr>
//             <th>Package</th>
//             <th>Guide</th>
//             <th>Date</th>
//             <th>Price</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {bookings.map((booking) => (
//             <tr key={booking._id}>
//               <td className="max-w-[180px] truncate">{booking.packageName}</td>
//               <td className="capitalize">{booking.guideName}</td>
//               <td>{formatDate(booking.date)}</td>
//               <td>${booking.price}</td>
//               <td>
//                 <span
//                   className={`badge ${
//                     booking.payment_status === 'paid'
//                       ? 'badge-success'
//                       : 'badge-warning'
//                   }`}
//                 >
//                   {booking.status || 'pending'}
//                 </span>
//               </td>
//               <td className="space-x-2">
//                 {booking.payment_status === 'unpaid' && (
//                   <>
//                     <button
//                       onClick={() => handlePay(booking._id)}
//                       className="btn btn-xs btn-primary"
//                     >
//                       Pay
//                     </button>
//                     <button
//                       onClick={() => handleDelete(booking._id)}
//                       className="btn btn-xs btn-error"
//                     >
//                       Cancel
//                     </button>
//                   </>
//                 )}
//                 {booking.payment_status === 'paid' && (
//                   <span className="text-green-500">Paid</span>
//                 )}
//               </td>
//             </tr>
//           ))}
//           {bookings.length === 0 && (
//             <tr>
//               <td colSpan="6" className="text-center text-gray-500 py-6">
//                 No bookings found.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default MyBookings;




// level1

// import { useQuery } from '@tanstack/react-query';
// import React from 'react';

// import Swal from 'sweetalert2';
// import { useNavigate } from 'react-router';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const MyBookings = () => {
//     const { user } = useAuth();
//     const axiosSecure = useAxiosSecure();
//     const navigate = useNavigate();

//     // const { data: bookings = [], refetch } = useQuery({
//     //     queryKey: ['my-bookings', user.email],
//     //     queryFn: async () => {
//     //         // const res = await axiosSecure.get(`/tours?email=${user.email}`);
//     //         const res = await axiosSecure.get(`/tours?email=${user.email}`);
//     //         return res.data;
//     //     }
//     // })

// const { data: bookings = [], refetch, isLoading } = useQuery({
//   queryKey: ['my-bookings', user?.email],
//   enabled: !!user?.email,
//   queryFn: async () => {
//     //cut
//     // const res = await axiosSecure.get(`/tours?email=${user?.email}`);

//     const res = await axiosSecure.get(`/my-bookings?email=${user?.email}`);
//     return res.data;
//   },
// });

// if (isLoading) {
//   return <div className="text-center py-10">Loading your bookings...</div>;
// }
//     console.log(bookings);

//     const handleView = (id) => {
//         console.log("View booking", id);
//         // You could open a modal or navigate to a detail page
//     };

//     const handlePay = (id) => {
//         console.log("Proceed to payment for", id);

//         // navigate(`/dashboard/payment/${id}`)
//         navigate(`/payment/${id}`)
//     };

//     const handleDelete = async (id) => {
//         const confirm = await Swal.fire({
//             title: "Are you sure?",
//             text: "This booking will be permanently deleted!",
//             icon: "warning",
//             showCancelButton: true,
//             confirmButtonText: "Yes, delete it",
//             cancelButtonText: "Cancel",
//             confirmButtonColor: "#e11d48", // red-600
//             cancelButtonColor: "#6b7280",  // gray-500
//         });
//         if (confirm.isConfirmed) {
//             try {

//                 axiosSecure.delete(`/tours/${id}`)
//                     //addmine
              

//                        //addmine end
//                     .then(res => {
//                         console.log(res.data);
//                         if (res.data.deletedCount) {
//                             Swal.fire({
//                                 title: "Deleted!",
//                                 text: "booking has been deleted.",
//                                 icon: "success",
//                                 timer: 1500,
//                                 showConfirmButton: false,
//                             });
//                         }
//                         refetch();
//                     })


//             } catch (err) {
//                 Swal.fire("Error", err.message || "Failed to delete booking", "error");
//             }
//         }
//     };

//     const formatDate = (iso) => {
//         return new Date(iso).toLocaleString(); // Format: "6/22/2025, 3:11:31 AM"
//     };

//     return (
//         <div className="overflow-x-auto shadow-md rounded-xl">
//           <h1 className='text-5xl'>My Bookings</h1>
//             <table className="table table-zebra w-full">
//                 <thead className="bg-base-200 text-base font-semibold">
//                     <tr>
                       
//                                 <th>Package</th>
//                                 <th>Guide</th>
//                                <th>Date</th>
//                                <th>Price</th>
//                                {/* <th>Cost</th> */}
//                                <th>Status</th>
//                                <th>Actions</th>

//                     </tr>
//                 </thead>
//                 <tbody>
//                     {bookings.map((booking, index) => (
//                         <tr key={booking._id}>
//                             <td>{index + 1}</td>

//                             <td className="max-w-[180px] truncate">{booking.pakage}</td>
//                             <td className="capitalize">{booking.guide}</td>
                          
                          
//                             <td>{formatDate(booking.creation_date)}</td>
//                             <td>৳{booking.cost}</td>
                                             
//                             <td>
//                                 <span
//                                     className={`badge ${booking.payment_status === "paid"
//                                         ? "badge-success"
//                                         : "badge-error"
//                                         }`}
//                                 >
//                                     {booking.payment_status}
//                                 </span>
//                             </td>
//                             <td className="space-x-2">
//                                 <button
//                                     onClick={() => handleView(booking._id)}
//                                     className="btn btn-xs btn-outline"
//                                 >
//                                     View
//                                 </button>
//                                 {booking.payment_status === "unpaid" && (
//                                     <button
//                                         onClick={() => handlePay(booking._id)}
//                                         className="btn btn-xs btn-primary text-black"
//                                     >
//                                         Pay
//                                     </button>
//                                 )}
//                                 <button
//                                     onClick={() => handleDelete(booking._id)}
//                                     className="btn btn-xs btn-error"
//                                 >
//                                     Delete
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                     {bookings.length === 0 && (
//                         <tr>
//                             <td colSpan="6" className="text-center text-gray-500 py-6">
//                                 No booking found.
//                             </td>
//                         </tr>
//                     )}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default MyBookings;


//thik double

// import { useQuery } from '@tanstack/react-query';
// import React from 'react';

// import Swal from 'sweetalert2';
// import { useNavigate } from 'react-router';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const MyBookings = () => {
//     const { user } = useAuth();
//     const axiosSecure = useAxiosSecure();
//     const navigate = useNavigate();

//     // const { data: bookings = [], refetch } = useQuery({
//     //     queryKey: ['my-bookings', user.email],
//     //     queryFn: async () => {
//     //         // const res = await axiosSecure.get(`/tours?email=${user.email}`);
//     //         const res = await axiosSecure.get(`/tours?email=${user.email}`);
//     //         return res.data;
//     //     }
//     // })

// const { data: bookings = [], refetch, isLoading } = useQuery({
//   queryKey: ['my-bookings', user?.email],
//   enabled: !!user?.email,
//   queryFn: async () => {
//     // const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//     const res = await axiosSecure.get(`/my-bookings?email=${user?.email}`);
//     return res.data;
//   },
// });

// if (isLoading) {
//   return <div className="text-center py-10">Loading your bookings...</div>;
// }
//     console.log(bookings);

//     const handleView = (id) => {
//         console.log("View booking", id);
//         // You could open a modal or navigate to a detail page
//     };

//     const handlePay = (id) => {
//         console.log("Proceed to payment for", id);

//         // navigate(`/dashboard/payment/${id}`)
//         navigate(`/payment/${id}`)
//     };

//     const handleDelete = async (id) => {
//         const confirm = await Swal.fire({
//             title: "Are you sure?",
//             text: "This booking will be permanently deleted!",
//             icon: "warning",
//             showCancelButton: true,
//             confirmButtonText: "Yes, delete it",
//             cancelButtonText: "Cancel",
//             confirmButtonColor: "#e11d48", // red-600
//             cancelButtonColor: "#6b7280",  // gray-500
//         });
//         if (confirm.isConfirmed) {
//             try {

//                 axiosSecure.delete(`/tours/${id}`)
//                     //addmine
              

//                        //addmine end
//                     .then(res => {
//                         console.log(res.data);
//                         if (res.data.deletedCount) {
//                             Swal.fire({
//                                 title: "Deleted!",
//                                 text: "booking has been deleted.",
//                                 icon: "success",
//                                 timer: 1500,
//                                 showConfirmButton: false,
//                             });
//                         }
//                         refetch();
//                     })


//             } catch (err) {
//                 Swal.fire("Error", err.message || "Failed to delete booking", "error");
//             }
//         }
//     };

//     const formatDate = (iso) => {
//         return new Date(iso).toLocaleString(); // Format: "6/22/2025, 3:11:31 AM"
//     };

//     return (
//         <div className="overflow-x-auto shadow-md rounded-xl">
//           <h1 className='text-5xl'>My Bookings</h1>
//             <table className="table table-zebra w-full">
//                 <thead className="bg-base-200 text-base font-semibold">
//                     <tr>
//                         {/* <th>#</th>
//                         <th>Title</th>
//                         <th>Type</th>
//                         <th>Created At</th>
//                         <th>Cost</th>
//                         <th>Payment</th>
//                         <th>Actions</th>
//                          */}
//                                 <th>Package</th>
//                                 <th>Guide</th>
//                                <th>Date</th>
//                                <th>Price</th>
//                                {/* <th>Cost</th> */}
//                                <th>Status</th>
//                                <th>Actions</th>

//                     </tr>
//                 </thead>
//                 <tbody>
//                     {bookings.map((booking, index) => (
//                         <tr key={booking._id}>
//                             <td>{index + 1}</td>

//                             <td className="max-w-[180px] truncate">{booking.pakage}</td>
//                             <td className="capitalize">{booking.guide}</td>
                          
                          
//                             <td>{formatDate(booking.creation_date)}</td>
//                             <td>৳{booking.cost}</td>
                          

//                             {/* <td className="max-w-[180px] truncate">{booking.title}</td>
//                             <td className="capitalize">{booking.type}</td>
//                             <td>{formatDate(booking.creation_date)}</td>
//                             <td>৳{booking.cost}</td> */}
//                             <td>
//                                 <span
//                                     className={`badge ${booking.payment_status === "paid"
//                                         ? "badge-success"
//                                         : "badge-error"
//                                         }`}
//                                 >
//                                     {booking.payment_status}
//                                 </span>
//                             </td>
//                             <td className="space-x-2">
//                                 <button
//                                     onClick={() => handleView(booking._id)}
//                                     className="btn btn-xs btn-outline"
//                                 >
//                                     View
//                                 </button>
//                                 {booking.payment_status === "unpaid" && (
//                                     <button
//                                         onClick={() => handlePay(booking._id)}
//                                         className="btn btn-xs btn-primary text-black"
//                                     >
//                                         Pay
//                                     </button>
//                                 )}
//                                 <button
//                                     onClick={() => handleDelete(booking._id)}
//                                     className="btn btn-xs btn-error"
//                                 >
//                                     Delete
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                     {bookings.length === 0 && (
//                         <tr>
//                             <td colSpan="6" className="text-center text-gray-500 py-6">
//                                 No booking found.
//                             </td>
//                         </tr>
//                     )}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default MyBookings;












// // components/MyBookings.jsx
// import { useQuery } from '@tanstack/react-query';

// import { useNavigate } from 'react-router';

// import Swal from 'sweetalert2'
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const MyBookings = () => {

//   const axiosSecure = useAxiosSecure();
//   const navigate = useNavigate();
//   const userEmail = localStorage.getItem('user-email'); // or useAuth()

//   // Fetch all bookings for this user
//   const { data: bookings = [], isLoading } = useQuery({
//     queryKey: ['my-bookings', userEmail],
//     queryFn: async () => {
//       // const res = await axiosSecure.get(`/bookings?email=${userEmail}`);

//       const res = await axiosSecure.get(`/tours?email=${userEmail}`);
//       return res.data;
//     },
//   });

//   const handleCancel = async (id) => {
//     const confirm = await Swal.fire({
//       title: 'Are you sure?',
//       text: 'This booking will be cancelled.',
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonText: 'Yes, cancel it!',
//     });

//     if (confirm.isConfirmed) {
//       const res = await axiosSecure.delete(`/my-bookings/${id}`);
//       if (res.data.deletedCount > 0) {
//         Swal.fire('Cancelled!', 'Your booking has been cancelled.', 'success');
//       }
//     }
//   };

//   const handlePayment = (bookingId) => {
//     navigate(`/payment/${bookingId}`);
//   };

//   if (isLoading) return <p>Loading bookings...</p>;

//   return (
//     <div className="overflow-x-auto mt-5">
//       <h2 className="text-2xl font-bold mb-4">My Bookings </h2>
     

//       <table className="table table-zebra">
//         <thead>
//           <tr>
//             <th>Package</th>
//             <th>Guide</th>
//             <th>Date</th>
//             <th>Price</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {bookings.map(booking => (
//             <tr key={booking._id}>
//               <td>{booking.packageName}</td>
//               <td>{booking.guideName}</td>
//               <td>{booking.tourDate}</td>
//               <td>${booking.price}</td>
//               <td className="capitalize">{booking.status}</td>
//               <td className="space-x-2">
//                 {booking.status === 'pending' && (
//                   <>
//                     <button
//                       className="btn btn-sm btn-success"
//                       onClick={() => handlePayment(booking._id)}
//                     >
//                       Pay
//                     </button>
//                     <button
//                       className="btn btn-sm btn-error"
//                       onClick={() => handleCancel(booking._id)}
//                     >
//                       Cancel
//                     </button>
//                   </>
//                 )}
//                 {booking.status !== 'pending' && <span>--</span>}
                
//                 {/* {booking.status !== 'pending' && <span>--</span>} */}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default MyBookings;










//2chat
// MyBookings.jsx
// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import useAuth from '../../../hooks/useAuth';

// const MyBookings = () => {
//   const { user } = useAuth();
//   const [bookings, setBookings] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (user?.email) {
//       fetch(`/api/bookings?email=${user.email}`)
//         .then(res => res.json())
//         .then(data => setBookings(data));
//     }
//   }, [user]);

//   const handleCancel = (id) => {
//     fetch(`/api/bookings/${id}`, { method: 'DELETE' })
//       .then(res => res.json())
//       .then(() => {
//         setBookings(prev => prev.filter(booking => booking._id !== id));
//       });
//   };

//   const handlePay = (bookingId) => {
//     navigate(`/payment/${bookingId}`);
//   };

//   return (
//     <div className="p-4 max-w-6xl mx-auto">
//       <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
//       <div className="overflow-x-auto">
//         <table className="min-w-full border">
//           <thead>
//             <tr className="bg-gray-200">
//               <th className="p-2 border">Package</th>
//               <th className="p-2 border">Guide</th>
//               <th className="p-2 border">Date</th>
//               <th className="p-2 border">Price</th>
//               <th className="p-2 border">Status</th>
//               <th className="p-2 border">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {bookings.map((booking) => (
//               <tr key={booking._id} className="text-center">
//                 <td className="p-2 border">{booking.packageName}</td>
//                 <td className="p-2 border">{booking.tourGuide}</td>
//                 <td className="p-2 border">{new Date(booking.tourDate).toLocaleDateString()}</td>
//                 <td className="p-2 border">৳{booking.price}</td>
//                 <td className="p-2 border">{booking.status}</td>
//                 <td className="p-2 border space-x-2">
//                   {booking.status === 'pending' && (
//                     <>
//                       <button
//                         className="bg-green-600 text-white px-3 py-1 rounded"
//                         onClick={() => handlePay(booking._id)}
//                       >
//                         Pay
//                       </button>
//                       <button
//                         className="bg-red-500 text-white px-3 py-1 rounded"
//                         onClick={() => handleCancel(booking._id)}
//                       >
//                         Cancel
//                       </button>
//                     </>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default MyBookings;


// {"_id":"64ab1f010","name":"Habiba Khatun","photo":"/images/habiba.jpg","bio":"I focus on tours involving handicrafts, markets, and folk art.","languages":["Bengali","English"],"contact":"habiba@handicrafttour.com","rating":{"$numberDouble":"4.6"},"reviewsCount":{"$numberInt":"80"},"stories":[{"id":"1","title":"Nakshi Kantha Village Visit","image":"/images/story-nakshi.jpg","description":"Watch local women create beautiful embroidered quilts by hand."},{"id":"2","title":"Pottery & Local Market Tour","image":"/images/story-pottery.jpg","description":"Explore rural markets and traditional clay pottery making."}]}