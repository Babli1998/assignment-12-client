
//22222222

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { FaSearch, FaUserSlash } from "react-icons/fa";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../routes/Loading";



const ActiveAssign = () => {
  const axiosSecure = useAxiosSecure();
  const [searchTerm, setSearchTerm] = useState("");

  // 🟡 Load Active Riders with React Query
  const { data: actives = [], isLoading, refetch, error } = useQuery({
    queryKey: ["active-assign"],
    queryFn: async () => {
      const res = await axiosSecure.get("/guides-active");
      return res.data;
    },
  });

  // 🔴 Handle Deactivation
  const handleDeactivate = async (id) => {
    const confirm = await Swal.fire({
      title: "Deactivate this assign?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, deactivate",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;

    try {
     
      await axiosSecure.patch(`/guides/${id}/status`, { status: "deactivated" });
      Swal.fire("Done", "assign has been deactivated", "success");
      refetch();
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Failed to deactivate act", "error");
    }
  };

  // 🔎 Filtered List
  const filteredActives = actives.filter((act) =>
    act.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Active Guides</h2>

      {/* 🔍 Search Field */}
      <div className="mb-4 flex items-center gap-2">
        <FaSearch />
        <input
          type="text"
          placeholder="Search by name"
          className="input input-bordered w-full max-w-md"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* 🌀 Loading/Error */}
      {isLoading && <p className="text-center"><Loading></Loading></p>}
      {error && <p className="text-center text-red-500">Failed to load assign</p>}

      {/* 📊 Table */}
      {!isLoading && !error && (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                {/* <th>Phone</th> */}
              
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredActives .map((act) => (
                <tr key={act._id}>
                  <td>{act.name}</td>
                  <td>{act.email}</td>
                  
                  {/* <td>{ <act.phone}</td> */}
                 
                  <td><span className="badge badge-success text-white">Active</span></td>
                  <td>
                    <button
                      onClick={() => handleDeactivate(act._id)}
                      className="btn btn-sm btn-error"
                    >
                      <FaUserSlash className="mr-1" /> Deactivate
                    </button>
                  </td>
                </tr>
              ))}
              {filteredActives .length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center text-gray-500">
                    No matching actives found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ActiveAssign;



//ad29

// //22222222

// import { useState } from "react";
// import { useQuery } from "@tanstack/react-query";
// import Swal from "sweetalert2";
// import { FaSearch, FaUserSlash } from "react-icons/fa";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";



// const ActiveAssign = () => {
//   const axiosSecure = useAxiosSecure();
//   const [searchTerm, setSearchTerm] = useState("");

//   // 🟡 Load Active Riders with React Query
//   const { data: actives = [], isLoading, refetch, error } = useQuery({
//     queryKey: ["active-assign"],
//     queryFn: async () => {
//       // const res = await axiosSecure.get("/pendings/active");
//       const res = await axiosSecure.get("/tours");
//       return res.data;
//     },
//   });

//   // 🔴 Handle Deactivation
//   const handleDeactivate = async (id) => {
//     const confirm = await Swal.fire({
//       title: "Deactivate this assign?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes, deactivate",
//       cancelButtonText: "Cancel",
//     });

//     if (!confirm.isConfirmed) return;

//     try {
//       // await axiosSecure.patch(`/pendings/${id}/status`, { status: "deactivated" });

//       await axiosSecure.patch(`/tours/${id}/status`, { status: "deactivated" });
//       Swal.fire("Done", "assign has been deactivated", "success");
//       refetch();
//     } catch (error) {
//       console.error(error);
//       Swal.fire("Error", "Failed to deactivate act", "error");
//     }
//   };

//   // 🔎 Filtered List
//   const filteredActives = actives.filter((act) =>
//     act.name?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-semibold mb-4">Active Assign</h2>

//       {/* 🔍 Search Field */}
//       <div className="mb-4 flex items-center gap-2">
//         <FaSearch />
//         <input
//           type="text"
//           placeholder="Search by name"
//           className="input input-bordered w-full max-w-md"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//       </div>

//       {/* 🌀 Loading/Error */}
//       {isLoading && <p className="text-center">Loading active assign...</p>}
//       {error && <p className="text-center text-red-500">Failed to load assign</p>}

//       {/* 📊 Table */}
//       {!isLoading && !error && (
//         <div className="overflow-x-auto">
//           <table className="table table-zebra w-full">
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Email</th>
//                 {/* <th>Phone</th> */}
              
//                 <th>Status</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredActives .map((act) => (
//                 <tr key={act._id}>
//                   <td>{act.name}</td>
//                   <td>{act.email}</td>
                  
//                   {/* <td>{ <act.phone}</td> */}
                 
//                   <td><span className="badge badge-success text-white">Active</span></td>
//                   <td>
//                     <button
//                       onClick={() => handleDeactivate(act._id)}
//                       className="btn btn-sm btn-error"
//                     >
//                       <FaUserSlash className="mr-1" /> Deactivate
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//               {filteredActives .length === 0 && (
//                 <tr>
//                   <td colSpan="8" className="text-center text-gray-500">
//                     No matching actives found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ActiveAssign;



//level1
// import { useState } from "react";
// import { useQuery } from "@tanstack/react-query";
// import Swal from "sweetalert2";
// import { FaSearch, FaUserSlash } from "react-icons/fa";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";



// const ActiveAssign = () => {
//   const axiosSecure = useAxiosSecure();
//   const [searchTerm, setSearchTerm] = useState("");

//   // 🟡 Load Active Riders with React Query
//   const { data: actives = [], isLoading, refetch, error } = useQuery({
//     queryKey: ["active-assign"],
//     queryFn: async () => {
//       const res = await axiosSecure.get("/pendings/active");
//       return res.data;
//     },
//   });

//   // 🔴 Handle Deactivation
//   const handleDeactivate = async (id) => {
//     const confirm = await Swal.fire({
//       title: "Deactivate this assign?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes, deactivate",
//       cancelButtonText: "Cancel",
//     });

//     if (!confirm.isConfirmed) return;

//     try {
//       await axiosSecure.patch(`/pendings/${id}/status`, { status: "deactivated" });
//       Swal.fire("Done", "assign has been deactivated", "success");
//       refetch();
//     } catch (error) {
//       console.error(error);
//       Swal.fire("Error", "Failed to deactivate act", "error");
//     }
//   };

//   // 🔎 Filtered List
//   const filteredActives = actives.filter((act) =>
//     act.name?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-semibold mb-4">Active Riders</h2>

//       {/* 🔍 Search Field */}
//       <div className="mb-4 flex items-center gap-2">
//         <FaSearch />
//         <input
//           type="text"
//           placeholder="Search by name"
//           className="input input-bordered w-full max-w-md"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//       </div>

//       {/* 🌀 Loading/Error */}
//       {isLoading && <p className="text-center">Loading active assign...</p>}
//       {error && <p className="text-center text-red-500">Failed to load assign</p>}

//       {/* 📊 Rider Table */}
//       {!isLoading && !error && (
//         <div className="overflow-x-auto">
//           <table className="table table-zebra w-full">
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Email</th>
//                 {/* <th>Phone</th>
//                 <th>Region</th>
//                 <th>District</th>
//                 <th>Bike</th> */}
//                 <th>Status</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredActives .map((act) => (
//                 <tr key={act._id}>
//                   <td>{act.name}</td>
//                   <td>{act.email}</td>
//                   {/* <act.phone}</td>
//                   <td>{rider.region}</td>
//                   <td>{rider.district}</td>
//                   <td>{rider.bike_brand} - {rider.bike_registration}</td> */}
//                   <td><span className="badge badge-success text-white">Active</span></td>
//                   <td>
//                     <button
//                       onClick={() => handleDeactivate(act._id)}
//                       className="btn btn-sm btn-error"
//                     >
//                       <FaUserSlash className="mr-1" /> Deactivate
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//               {filteredActives .length === 0 && (
//                 <tr>
//                   <td colSpan="8" className="text-center text-gray-500">
//                     No matching actives found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ActiveAssign;



///dashboard/active-assign