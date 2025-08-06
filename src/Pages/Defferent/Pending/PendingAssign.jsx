
//1111111

import { useState } from "react";
import Swal from "sweetalert2";
import { FaEye, FaCheck, FaTimes } from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import Loading from "../../../routes/Loading";



  const PendingAssign = () => {
  const [selectedPen, setSelectedPen] = useState(null);
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth(); 

  const { isPending, data: pens = [], refetch } = useQuery({
    queryKey: ['pending-guides'],
    queryFn: async () => {
      const res = await axiosSecure.get("/guides-pending");
      return res.data;
    }
  });

  if (isPending) return <Loading></Loading>;

  const filteredPens = pens.filter(pen => pen.email === user?.email);

   const handleDecision = async (id, action, email) => {
    const confirm = await Swal.fire({
      title: `${action === "approve" ? "Approve" : "Reject"} Application?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;

    try {
      const status = action === "approve" ? "active" : "rejected";
       await axiosSecure.patch(`/guides/${id}/status`, {
        
      // await axiosSecure.patch(`/tours/${id}/status`, {  
        status,
        email,
      });

      refetch();
      Swal.fire("Success", `Application ${action}d successfully`, "success");
    } catch (err) {
      Swal.fire("Error", "Could not update application status", "error", err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Pending Guides Applications</h2>

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Applied</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPens.map((pen) => (
              <tr key={pen._id}>
                <td>{pen.name}</td>
                {/* <td>{pen.touristName}</td> */}
                <td>{pen.email}</td>
                {/* <td>{new Date(pen.created_at).toLocaleDateString()}</td> */}

                <td>{new Date(pen.date).toLocaleDateString()}</td>
                <td className="flex gap-2">
                  <button
                    onClick={() => setSelectedPen(pen)}
                    className="btn btn-sm btn-info"
                  >
                    <FaEye />
                  </button>
                  <button
                    onClick={() => handleDecision(pen._id, "approve", pen.email)}
                    className="btn btn-sm btn-success"
                  >
                    <FaCheck />
                  </button>
                  <button
                    onClick={() => handleDecision(pen._id, "reject", pen.email)}
                    className="btn btn-sm btn-error"
                  >
                    <FaTimes />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedPen && (
        <dialog id="pendingDetailsModal" className="modal modal-open">
          <div className="modal-box max-w-2xl">
            <h3 className="font-bold text-xl mb-2">Pending Details</h3>
            <div className="space-y-2">
              <p><strong>Name:</strong> {selectedPen.name}</p>
              <p><strong>Email:</strong> {selectedPen.email}</p>
              <p><strong>Applied At:</strong> {new Date(selectedPen.created_at).toLocaleString()}</p>
              {selectedPen.note && <p><strong>Note:</strong> {selectedPen.note}</p>}
            </div>
            <div className="modal-action mt-4">
              <button
                className="btn btn-outline"
                onClick={() => setSelectedPen(null)}
              >
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default PendingAssign;




//ad29
// //1111111

// import { useState } from "react";
// import Swal from "sweetalert2";
// import { FaEye, FaCheck, FaTimes } from "react-icons/fa";
// import { useQuery } from "@tanstack/react-query";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";
// import useAuth from "../../../hooks/useAuth";
// import Loading from "../../../routes/Loading";



// const PendingAssign = () => {
//   const [selectedPen, setSelectedPen] = useState(null);
//   const axiosSecure = useAxiosSecure();
//   const { user } = useAuth(); // ✅ Getting logged-in user

//   const { isPending, data: pens = [], refetch } = useQuery({
//     queryKey: ['pending-assign'],
//     queryFn: async () => {
//       // const res = await axiosSecure.get("/pendings/pending");

//       const res = await axiosSecure.get("/tours");
//       return res.data;
//     }
//   });

//   if (isPending) return <Loading></Loading>;
//   // if (isPending) return '...loading';

//   // ✅ Optionally filter applications based on logged-in user
//   const filteredPens = pens.filter(pen => pen.email === user?.email);

//   const handleDecision = async (id, action, email) => {
//     const confirm = await Swal.fire({
//       title: `${action === "approve" ? "Approve" : "Reject"} Application?`,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes",
//       cancelButtonText: "Cancel",
//     });

//     if (!confirm.isConfirmed) return;

//     try {
//       const status = action === "approve" ? "active" : "rejected";
//       // await axiosSecure.patch(`/pendings/${id}/status`, {
// // 
//       await axiosSecure.patch(`/tours/${id}/status`, {
//         status,
//         email,
//       });

//       refetch();
//       Swal.fire("Success", `Application ${action}d successfully`, "success");
//     } catch (err) {
//       Swal.fire("Error", "Could not update application status", "error", err);
//     }
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-semibold mb-4">Pending Assign Applications</h2>

//       <div className="overflow-x-auto">
//         <table className="table table-zebra w-full">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Applied</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredPens.map((pen) => (
//               <tr key={pen._id}>
//                 <td>{pen.name}</td>
//                 {/* <td>{pen.touristName}</td> */}
//                 <td>{pen.email}</td>
//                 {/* <td>{new Date(pen.created_at).toLocaleDateString()}</td> */}

//                 <td>{new Date(pen.date).toLocaleDateString()}</td>
//                 <td className="flex gap-2">
//                   <button
//                     onClick={() => setSelectedPen(pen)}
//                     className="btn btn-sm btn-info"
//                   >
//                     <FaEye />
//                   </button>
//                   <button
//                     onClick={() => handleDecision(pen._id, "approve", pen.email)}
//                     className="btn btn-sm btn-success"
//                   >
//                     <FaCheck />
//                   </button>
//                   <button
//                     onClick={() => handleDecision(pen._id, "reject", pen.email)}
//                     className="btn btn-sm btn-error"
//                   >
//                     <FaTimes />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {selectedPen && (
//         <dialog id="pendingDetailsModal" className="modal modal-open">
//           <div className="modal-box max-w-2xl">
//             <h3 className="font-bold text-xl mb-2">Pending Details</h3>
//             <div className="space-y-2">
//               <p><strong>Name:</strong> {selectedPen.name}</p>
//               <p><strong>Email:</strong> {selectedPen.email}</p>
//               <p><strong>Applied At:</strong> {new Date(selectedPen.created_at).toLocaleString()}</p>
//               {selectedPen.note && <p><strong>Note:</strong> {selectedPen.note}</p>}
//             </div>
//             <div className="modal-action mt-4">
//               <button
//                 className="btn btn-outline"
//                 onClick={() => setSelectedPen(null)}
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </dialog>
//       )}
//     </div>
//   );
// };

// export default PendingAssign;






// import { useState } from "react";
// import Swal from "sweetalert2";
// import { FaEye, FaCheck, FaTimes } from "react-icons/fa";

// import { useQuery } from "@tanstack/react-query";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";

// const PendingAssign = () => {


//     const [selectedPen, setSelectedPen] = useState(null);


//     const axiosSecure = useAxiosSecure();

//     // const { isPending, data: riders = [], refetch } = useQuery({

//     const { isPending, data: pens = [], refetch } = useQuery({
//         queryKey: ['pending-assign'],
//         queryFn: async () => {

//             // const res = await axiosSecure.get("/riders/pending");
//             // const res = await axiosSecure.get("/tours/pending");

//             const res = await axiosSecure.get("/pendings/pending");
//             return res.data;
//         }
//     })

//     if (isPending) {
//         return '...loading'
//     }

//     const handleDecision = async (id, action, email) => {
//         const confirm = await Swal.fire({
//             title: `${action === "approve" ? "Approve" : "Reject"} Application?`,
//             icon: "warning",
//             showCancelButton: true,
//             confirmButtonText: "Yes",
//             cancelButtonText: "Cancel",
//         });

//         if (!confirm.isConfirmed) return;

//         try {
//             const status = action === "approve" ? "active" : "rejected"

//             // await axiosSecure.patch(`/riders/${id}/status`, {
//             // await axiosSecure.patch(`/tours/${id}/status`, {

//             await axiosSecure.patch(`/pendings/${id}/status`, {
//                 status,
//                 email
//             });

//             refetch();

//             Swal.fire("Success", `pen ${action}d successfully`, "success");

//         } catch (err) {
//             Swal.fire("Error", "Could not update assign status", err);
//         }
//     };

//     return (
//         <div className="p-6">
//             <h2 className="text-2xl font-semibold mb-4">Pending Assign Applications</h2>

//             <div className="overflow-x-auto">
//                 <table className="table table-zebra w-full">
//                     <thead>
//                         <tr>
//                             <th>Name</th>
//                             <th>Email</th>
//                             {/* <th>Region</th>
//                             <th>District</th>
//                             <th>Phone</th> */}
//                             <th>Applied</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {pens.map((pen) => (
//                             <tr key={pen._id}>
//                                 <td>{pen.name}</td>
//                                 <td>{pen.email}</td>
//                                 {/* <td>{pen.region}</td>
//                                 <td>{pen.district}</td>
//                                 <td>{rider.phone}</td> */}
//                                 <td>{new Date(pen.created_at).toLocaleDateString()}</td>
//                                 <td className="flex gap-2">
//                                     <button
//                                         onClick={() => setSelectedPen(pen)}
//                                         className="btn btn-sm btn-info"
//                                     >
//                                         <FaEye />
//                                     </button>
//                                     <button
//                                         onClick={() => handleDecision(pen._id, "approve", pen.email)}
//                                         className="btn btn-sm btn-success"
//                                     >
//                                         <FaCheck />
//                                     </button>
//                                     <button
//                                         onClick={() => handleDecision(pen._id, "reject", pen.email)}
//                                         className="btn btn-sm btn-error"
//                                     >
//                                         <FaTimes />
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>

//             {/* Modal for viewing rider details */}
//             {selectedPen && (
//                 <dialog id="riderDetailsModal" className="modal modal-open">
//                     <div className="modal-box max-w-2xl">
//                         <h3 className="font-bold text-xl mb-2">Pending Details</h3>
//                         <div className="space-y-2">
//                             <p><strong>Name:</strong> {selectedPen.name}</p>
//                             <p><strong>Email:</strong> {selectedPen.email}</p>

//                             {/* <p><strong>Phone:</strong> {selectedPen.phone}</p>
//                             <p><strong>Age:</strong> {selectedPen.age}</p>
//                             <p><strong>NID:</strong> {selectedPen.nid}</p>
//                             <p><strong>Bike Brand:</strong> {selectedPen.bike_brand}</p>
//                             <p><strong>Bike Registration:</strong> {selectedPen.bike_registration}</p>
//                             <p><strong>Region:</strong> {selectedPen.region}</p>
//                             <p><strong>District:</strong> {selectedPen.district}</p> */}

//                             <p><strong>Applied At:</strong> {new Date(selectedPen.created_at).toLocaleString()}</p>
//                             {selectedPen.note && <p><strong>Note:</strong> {selectedPen.note}</p>}
//                         </div>

//                         <div className="modal-action mt-4">
//                             <button
//                                 className="btn btn-outline"
//                                 onClick={() => setSelectedPen(null)}
//                             >
//                                 Close
//                             </button>
//                         </div>
//                     </div>
//                 </dialog>
//             )}
//         </div>
//     );
// };

// export default PendingAssign;




