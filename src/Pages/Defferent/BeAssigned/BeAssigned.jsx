

//be assign
//module//assign guides

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FaMotorcycle } from "react-icons/fa";

import { useState } from "react";
import Swal from "sweetalert2";
import useTrackingLogger from "../../../hooks/useTrackingLogger";

import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";


const  BeAssigned = () => {
    const axiosSecure = useAxiosSecure();


    const [selectedBooking, setSelectedBooking] = useState(null);
 

    const [guides, setGuide] = useState([]);


    const [loadingGuide,  setLoadingGuide] = useState(false);
    const queryClient = useQueryClient();
    const { logTracking } = useTrackingLogger();
    const { user } = useAuth();

    const { data: tours = [], isLoading } = useQuery({
       

        queryKey: ["be-assign"],
        queryFn: async () => {
            const res = await axiosSecure.get(

             
                "/tours?payment_status=paid&delivery_status=not_collected"
               

                // "/tours?email=${email}"
            );
            // Sort oldest first
            return res.data.sort(

                (a, b) => new Date(a.date) - new Date(b.date)
            );
        },
    });



    const { mutateAsync: assignGuide } = useMutation({

        mutationFn: async ({ bookingId, guide}) => {
            setSelectedBooking(guide);
            
            const res = await axiosSecure.patch(`/tours/${bookingId}/assign`, {
           
                guideId:     guide._id,
                    //   _id: guide._id,
               guideemail: guide.email,
                guideName: guide.name,


            

            });
            return res.data;
        },
        onSuccess: async () => {
            queryClient.invalidateQueries(["assignableTours"]);
            Swal.fire("Success", " assigned successfully!", "success");

            // track guide assigned

          
            
            await logTracking({
                // tracking_id: selectedGuide.tracking_id,

                tracking_id: selectedBooking.tracking_id,
                status: "guide_assigned",
                
                // details: `Assigned to ${selectedGuide.name}`,
                details: `Assigned to ${selectedBooking.name}`,
                updated_by: user.email,
                // updated_by: user?.guideEmail,
            });


            document.getElementById("assignModal").close();
        },
        onError: () => {
            Swal.fire("Error", "Failed to assign guides", "error");
        },
    });

    // Step 2: Open modal and load matching
    const openAssignModal = async (booking) => {
       selectedBooking(booking);
        setLoadingGuide(true);
      
        setGuide([]);

        try {
         
            // const res = await axiosSecure.get("/tours/available", {

            const res = await axiosSecure.get("/guides/available", {
                params: {
                    // district: booking.sender_center, 
                //    type:booking.type,
                   guide:booking.guide,

                //  email:booking.email,
                // _id:booking._id,
                  
                },
            });
            setGuide(res.data);
        } catch (error) {
            console.error("Error fetching guidess", error);
            Swal.fire("Error", "Failed to load guides", "error");
        } finally {
            setLoadingGuide(false);
            document.getElementById("assignModal").showModal();
        }
    };

    return (
        <div className="p-6">
            {/* <h2 className="text-2xl font-bold mb-4">Assign Guides For Tourist </h2> */}
            <h2 className="text-2xl font-bold mb-4">My Assigned Tours </h2>

            {isLoading ? (
                <p>Loading assign...</p>
            ) : tours.length === 0 ? (
                <p className="text-gray-500">No available for assign.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr>
                                <th>Tracking ID</th>
                                <th>Title</th>
                                <th>Type</th>
                             
                                <th>Cost</th>
                                <th>Created At</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        {/* tours theke asce */}
                        <tbody>
                            {tours.map((tour) => (
                                <tr key={tour._id}>
                                    <td>{tour.tracking_id}</td>
                                    <td>{tour.title}</td>

                                    {/* <td>{tour.TourType}</td> */}
                                  {/* <td>৳{tour.price}</td>  */}

                                    <td>{tour.packageName}</td>
                                  <td>৳{tour.tourPrice}</td> 
                                    {/* <td>{new Date(tour.creation_date).toLocaleDateString()}</td> */}

                                    <td>{new Date(tour.date).toLocaleDateString()}</td>
                                    <td>
                                        <button
                                            onClick={() => openAssignModal(tour)}
                                            className="btn btn-sm btn-primary text-black">
                                            <FaMotorcycle className="inline-block mr-1" />
                                            Assign tour
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {/* 🛵 Assign tour  Modal */}
                    <dialog id="assignModal" className="modal">
                        <div className="modal-box max-w-2xl">
                            <h3 className="text-lg font-bold mb-3">
                               My Assign Tours:{" "}
                                <span className="text-primary">{selectedBooking?.title}</span>
                            </h3>

                            {loadingGuide? (
                                <p>Loading assigns...</p>
                           
                            ) : guides.length === 0 ? (
                                <p className="text-error">No available assign .</p>
                            ) : (
                                <div className="overflow-x-auto max-h-80 overflow-y-auto">
                                    <table className="table table-sm">
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Phone</th>
                                  
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {guides.map((guide) => (
                                                <tr key={guide._id}>
                                                    <td>{guide.name}</td>
                                                    <td>{guide.phone}</td>
                                                   
                                                    <td>
                                                        <button
                                                            onClick={() =>                                                           
                                                                assignGuide ({
                                                                bookingId: selectedBooking._id,
                                                                    guides,
                                                                })
                                                            }
                                                            className="btn btn-xs btn-success">
                                                            Assign
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            <div className="modal-action">
                                <form method="dialog">
                                    <button className="btn">Close</button>
                                </form>
                            </div>
                        </div>
                    </dialog>
                </div>
            )}
        </div>
    );
};

export default  BeAssigned;


//ad29

// //module

// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { FaMotorcycle } from "react-icons/fa";

// import { useState } from "react";
// import Swal from "sweetalert2";
// import useTrackingLogger from "../../../hooks/useTrackingLogger";

// import useAxiosSecure from "../../../hooks/useAxiosSecure";
// import useAuth from "../../../hooks/useAuth";


// const  BeAssigned = () => {
//     const axiosSecure = useAxiosSecure();


//     const [selectedBooking, setSelectedBooking] = useState(null);
 

//     const [guides, setGuide] = useState([]);


//     const [loadingGuide,  setLoadingGuide] = useState(false);
//     const queryClient = useQueryClient();
//     const { logTracking } = useTrackingLogger();
//     const { user } = useAuth();

//     const { data: tours = [], isLoading } = useQuery({
//         // queryKey: ["assignableParcels"],

//         queryKey: ["be-assign"],
//         queryFn: async () => {
//             const res = await axiosSecure.get(

//                 // "/parcels?payment_status=paid&delivery_status=not_collected"
//                 "/tours?payment_status=paid&delivery_status=not_collected"

//                 // "/tours?email=${email}"
//             );
//             // Sort oldest first
//             return res.data.sort(
//                 // (a, b) => new Date(a.creation_date) - new Date(b.creation_date)

//                 (a, b) => new Date(a.date) - new Date(b.date)
//             );
//         },
//     });

//     // const { mutateAsync: assignRider } = useMutation({

//     const { mutateAsync: assignGuide } = useMutation({

//         mutationFn: async ({ bookingId, guide}) => {
//             setSelectedBooking(guide);
//             // const res = await axiosSecure.patch(`/parcels/${parcelId}/assign`, {

//             // parcelId
//             const res = await axiosSecure.patch(`/tours/${bookingId}/assins`, {
           
//                 guideId:   guide._id,
//                    guideemail:    guide.email,
//                  guideName:   guide.name,


            

//             });
//             return res.data;
//         },
//         onSuccess: async () => {
//             queryClient.invalidateQueries(["assignableTours"]);
//             Swal.fire("Success", " assigned successfully!", "success");

//             // track guide assigned

          
            
//             await logTracking({
//                 // tracking_id: selectedGuide.tracking_id,

//                 tracking_id: selectedBooking.tracking_id,
//                 status: "guide_assigned",
                
//                 // details: `Assigned to ${selectedGuide.name}`,
//                 details: `Assigned to ${selectedBooking.name}`,
//                 // updated_by: user.email,
//                 updated_by: user?.guideEmail,
//             });


//             document.getElementById("assignModal").close();
//         },
//         onError: () => {
//             Swal.fire("Error", "Failed to assign rider", "error");
//         },
//     });

//     // Step 2: Open modal and load matching riders
//     const openAssignModal = async (booking) => {
//        selectedBooking(booking);
//         setLoadingGuide(true);
      
//         setGuide([]);

//         try {
//             // const res = await axiosSecure.get("/riders/available", {
//             const res = await axiosSecure.get("/tours/available", {
//                 params: {
//                     // district: booking.sender_center, // match with rider.district
//                    type:booking.type,
//                 },
//             });
//             setGuide(res.data);
//         } catch (error) {
//             console.error("Error fetching riders", error);
//             Swal.fire("Error", "Failed to load riders", "error");
//         } finally {
//             setLoadingGuide(false);
//             document.getElementById("assignModal").showModal();
//         }
//     };

//     return (
//         <div className="p-6">
//             <h2 className="text-2xl font-bold mb-4">Assign tours</h2>

//             {isLoading ? (
//                 <p>Loading assign...</p>
//             ) : tours.length === 0 ? (
//                 <p className="text-gray-500">No available for assign.</p>
//             ) : (
//                 <div className="overflow-x-auto">
//                     <table className="table table-zebra w-full">
//                         <thead>
//                             <tr>
//                                 <th>Tracking ID</th>
//                                 <th>Title</th>
//                                 <th>Type</th>
                             
//                                 <th>Cost</th>
//                                 <th>Created At</th>
//                                 <th>Action</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {tours.map((tour) => (
//                                 <tr key={tour._id}>
//                                     <td>{tour.tracking_id}</td>
//                                     <td>{tour.title}</td>
//                                     <td>{tour.type}</td>
//                                   <td>৳{tour.price}</td> 
//                                     {/* <td>{new Date(tour.creation_date).toLocaleDateString()}</td> */}

//                                     <td>{new Date(tour.date).toLocaleDateString()}</td>
//                                     <td>
//                                         <button
//                                             onClick={() => openAssignModal(tour)}
//                                             className="btn btn-sm btn-primary text-black">
//                                             <FaMotorcycle className="inline-block mr-1" />
//                                             Assign tour
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                     {/* 🛵 Assign tour  Modal */}
//                     <dialog id="assignModal" className="modal">
//                         <div className="modal-box max-w-2xl">
//                             <h3 className="text-lg font-bold mb-3">
//                                My Assign Tours:{" "}
//                                 <span className="text-primary">{selectedBooking?.title}</span>
//                             </h3>

//                             {loadingGuide? (
//                                 <p>Loading assigns...</p>
                           
//                             ) : guides.length === 0 ? (
//                                 <p className="text-error">No available assign .</p>
//                             ) : (
//                                 <div className="overflow-x-auto max-h-80 overflow-y-auto">
//                                     <table className="table table-sm">
//                                         <thead>
//                                             <tr>
//                                                 <th>Name</th>
//                                                 <th>Phone</th>
                                  
//                                                 <th>Action</th>
//                                             </tr>
//                                         </thead>
//                                         <tbody>
//                                             {guides.map((guide) => (
//                                                 <tr key={guide._id}>
//                                                     <td>{guide.name}</td>
//                                                     <td>{guide.phone}</td>
                                                   
//                                                     <td>
//                                                         <button
//                                                             onClick={() =>
//                                                                 // assignRider({

//                                                              assignGuide ({
//                                                                     // parcelId: selectedBooking._id,

//                                                                 bookingId: selectedBooking._id,
//                                                                     guides,
//                                                                 })
//                                                             }
//                                                             className="btn btn-xs btn-success">
//                                                             Assign
//                                                         </button>
//                                                     </td>
//                                                 </tr>
//                                             ))}
//                                         </tbody>
//                                     </table>
//                                 </div>
//                             )}

//                             <div className="modal-action">
//                                 <form method="dialog">
//                                     <button className="btn">Close</button>
//                                 </form>
//                             </div>
//                         </div>
//                     </dialog>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default  BeAssigned;









//level1 //module

// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { FaMotorcycle } from "react-icons/fa";
// // import useAxiosSecure from "../../../hooks/useAxiosSecure";
// import { useState } from "react";
// import Swal from "sweetalert2";
// // import useTrackingLogger from "../../../hooks/useTrackingLogger";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";
// import useAuth from "../../../hooks/useAuth";
// // import useAuth from "../../../hooks/useAuth";

// const  BeAssigned = () => {
//     const axiosSecure = useAxiosSecure();
//     // const [selectedParcel, setSelectedParcel] = useState(null);
//     const [selectedBooking, setSelectedBooking] = useState(null);
//     const [riders, setRiders] = useState([]);
//     const [loadingRiders, setLoadingRiders] = useState(false);
//     const queryClient = useQueryClient();
//     // const { logTracking } = useTrackingLogger();
//     const { user } = useAuth();

//     const { data: tours = [], isLoading } = useQuery({
//         // queryKey: ["assignableParcels"],
//         queryKey: ["be-assign"],
//         queryFn: async () => {
//             const res = await axiosSecure.get(
//                 // "/parcels?payment_status=paid&delivery_status=not_collected"
//                 "/tours?payment_status=paid&delivery_status=not_collected"

//                 // "/tours?email=${email}"
//             );
//             // Sort oldest first
//             return res.data.sort(
//                 (a, b) => new Date(a.creation_date) - new Date(b.creation_date)
//             );
//         },
//     });

//     const { mutateAsync: assignRider } = useMutation({
//         mutationFn: async ({ bookingId, booking }) => {
//             setSelectedBooking(booking );
//             // const res = await axiosSecure.patch(`/parcels/${parcelId}/assign`, {
//             const res = await axiosSecure.patch(`/tours/${bookingId}/assign`, {
//             bookingId:booking ._id,
//                 email: booking .email,
//               name:booking .name,
//             });
//             return res.data;
//         },
//         onSuccess: async () => {
//             queryClient.invalidateQueries(["assignableParcels"]);
//             Swal.fire("Success", "Rider assigned successfully!", "success");

//             // track rider assigned
//             // await logTracking({
//             //     tracking_id: selectedParcel.tracking_id,
//             //     status: "rider_assigned",
//             //     details: `Assigned to ${selectedRider.name}`,
//             //     updated_by: user.email,
//             // });
//             document.getElementById("assignModal").close();
//         },
//         onError: () => {
//             Swal.fire("Error", "Failed to assign rider", "error");
//         },
//     });

//     // Step 2: Open modal and load matching riders
//     const openAssignModal = async (parcel) => {
//        selectedBooking(parcel);
//         setLoadingRiders(true);
//         setRiders([]);

//         try {
//             // const res = await axiosSecure.get("/riders/available", {
//             const res = await axiosSecure.get("/tours/available", {
//                 params: {
//                     district: parcel.sender_center, // match with rider.district
//                 },
//             });
//             setRiders(res.data);
//         } catch (error) {
//             console.error("Error fetching riders", error);
//             Swal.fire("Error", "Failed to load riders", "error");
//         } finally {
//             setLoadingRiders(false);
//             document.getElementById("assignModal").showModal();
//         }
//     };

//     return (
//         <div className="p-6">
//             <h2 className="text-2xl font-bold mb-4">Assign tours</h2>

//             {isLoading ? (
//                 <p>Loading assign...</p>
//             ) : tours.length === 0 ? (
//                 <p className="text-gray-500">No available for assign.</p>
//             ) : (
//                 <div className="overflow-x-auto">
//                     <table className="table table-zebra w-full">
//                         <thead>
//                             <tr>
//                                 <th>Tracking ID</th>
//                                 <th>Title</th>
//                                 <th>Type</th>
//                                 <th>Sender Center</th>
//                                 <th>Receiver Center</th>
//                                 <th>Cost</th>
//                                 <th>Created At</th>
//                                 <th>Action</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {tours.map((parcel) => (
//                                 <tr key={parcel._id}>
//                                     <td>{parcel.tracking_id}</td>
//                                     <td>{parcel.title}</td>
//                                     <td>{parcel.type}</td>
//                                     {/* <td>{parcel.sender_center}</td>
//                                     <td>{parcel.receiver_center}</td>
//                                     <td>৳{parcel.cost}</td> */}
//                                     <td>৳{parcel.price}</td> 
//                                     <td>{new Date(parcel.creation_date).toLocaleDateString()}</td>
//                                     <td>
//                                         <button
//                                             onClick={() => openAssignModal(parcel)}
//                                             className="btn btn-sm btn-primary text-black">
//                                             <FaMotorcycle className="inline-block mr-1" />
//                                             Assign tour
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                     {/* 🛵 Assign Rider Modal */}
//                     <dialog id="assignModal" className="modal">
//                         <div className="modal-box max-w-2xl">
//                             <h3 className="text-lg font-bold mb-3">
//                                My Assign Tours:{" "}
//                                 <span className="text-primary">{selectedBooking?.title}</span>
//                             </h3>

//                             {loadingRiders ? (
//                                 <p>Loading riders...</p>
//                             ) : riders.length === 0 ? (
//                                 <p className="text-error">No available assign .</p>
//                             ) : (
//                                 <div className="overflow-x-auto max-h-80 overflow-y-auto">
//                                     <table className="table table-sm">
//                                         <thead>
//                                             <tr>
//                                                 <th>Name</th>
//                                                 <th>Phone</th>
//                                                 <th>Bike Info</th>
//                                                 <th>Action</th>
//                                             </tr>
//                                         </thead>
//                                         <tbody>
//                                             {tours.map((rider) => (
//                                                 <tr key={rider._id}>
//                                                     <td>{rider.name}</td>
//                                                     <td>{rider.phone}</td>
//                                                     <td>
//                                                         {rider.bike_brand} - {rider.bike_registration}
//                                                     </td>
//                                                     <td>
//                                                         <button
//                                                             onClick={() =>
//                                                                 assignRider({
//                                                                     parcelId: selectedBooking._id,
//                                                                     rider,
//                                                                 })
//                                                             }
//                                                             className="btn btn-xs btn-success">
//                                                             Assign
//                                                         </button>
//                                                     </td>
//                                                 </tr>
//                                             ))}
//                                         </tbody>
//                                     </table>
//                                 </div>
//                             )}

//                             <div className="modal-action">
//                                 <form method="dialog">
//                                     <button className="btn">Close</button>
//                                 </form>
//                             </div>
//                         </div>
//                     </dialog>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default  BeAssigned;



// thik double
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { FaMotorcycle } from "react-icons/fa";
// // import useAxiosSecure from "../../../hooks/useAxiosSecure";
// import { useState } from "react";
// import Swal from "sweetalert2";
// // import useTrackingLogger from "../../../hooks/useTrackingLogger";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";
// import useAuth from "../../../hooks/useAuth";
// // import useAuth from "../../../hooks/useAuth";

// const  BeAssigned = () => {
//     const axiosSecure = useAxiosSecure();
//     // const [selectedParcel, setSelectedParcel] = useState(null);
//     const [selectedBooking, setSelectedBooking] = useState(null);
//     const [riders, setRiders] = useState([]);
//     const [loadingRiders, setLoadingRiders] = useState(false);
//     const queryClient = useQueryClient();
//     // const { logTracking } = useTrackingLogger();
//     const { user } = useAuth();

//     const { data: tours = [], isLoading } = useQuery({
//         // queryKey: ["assignableParcels"],
//         queryKey: ["be-assign"],
//         queryFn: async () => {
//             const res = await axiosSecure.get(
//                 // "/parcels?payment_status=paid&delivery_status=not_collected"
//                 "/tours?payment_status=paid&delivery_status=not_collected"

//                 // "/tours?email=${email}"
//             );
//             // Sort oldest first
//             return res.data.sort(
//                 (a, b) => new Date(a.creation_date) - new Date(b.creation_date)
//             );
//         },
//     });

//     const { mutateAsync: assignRider } = useMutation({
//         mutationFn: async ({ bookingId, booking }) => {
//             setSelectedBooking(booking );
//             // const res = await axiosSecure.patch(`/parcels/${parcelId}/assign`, {
//             const res = await axiosSecure.patch(`/tours/${bookingId}/assign`, {
//             bookingId:booking ._id,
//                 email: booking .email,
//               name:booking .name,
//             });
//             return res.data;
//         },
//         onSuccess: async () => {
//             queryClient.invalidateQueries(["assignableParcels"]);
//             Swal.fire("Success", "Rider assigned successfully!", "success");

//             // track rider assigned
//             // await logTracking({
//             //     tracking_id: selectedParcel.tracking_id,
//             //     status: "rider_assigned",
//             //     details: `Assigned to ${selectedRider.name}`,
//             //     updated_by: user.email,
//             // });
//             document.getElementById("assignModal").close();
//         },
//         onError: () => {
//             Swal.fire("Error", "Failed to assign rider", "error");
//         },
//     });

//     // Step 2: Open modal and load matching riders
//     const openAssignModal = async (parcel) => {
//        selectedBooking(parcel);
//         setLoadingRiders(true);
//         setRiders([]);

//         try {
//             // const res = await axiosSecure.get("/riders/available", {
//             const res = await axiosSecure.get("/tours/available", {
//                 params: {
//                     district: parcel.sender_center, // match with rider.district
//                 },
//             });
//             setRiders(res.data);
//         } catch (error) {
//             console.error("Error fetching riders", error);
//             Swal.fire("Error", "Failed to load riders", "error");
//         } finally {
//             setLoadingRiders(false);
//             document.getElementById("assignModal").showModal();
//         }
//     };

//     return (
//         <div className="p-6">
//             <h2 className="text-2xl font-bold mb-4">Assign tours</h2>

//             {isLoading ? (
//                 <p>Loading assign...</p>
//             ) : tours.length === 0 ? (
//                 <p className="text-gray-500">No available for assign.</p>
//             ) : (
//                 <div className="overflow-x-auto">
//                     <table className="table table-zebra w-full">
//                         <thead>
//                             <tr>
//                                 <th>Tracking ID</th>
//                                 <th>Title</th>
//                                 <th>Type</th>
//                                 <th>Sender Center</th>
//                                 <th>Receiver Center</th>
//                                 <th>Cost</th>
//                                 <th>Created At</th>
//                                 <th>Action</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {tours.map((parcel) => (
//                                 <tr key={parcel._id}>
//                                     <td>{parcel.tracking_id}</td>
//                                     <td>{parcel.title}</td>
//                                     <td>{parcel.type}</td>
//                                     {/* <td>{parcel.sender_center}</td>
//                                     <td>{parcel.receiver_center}</td>
//                                     <td>৳{parcel.cost}</td> */}
//                                     <td>৳{parcel.price}</td> 
//                                     <td>{new Date(parcel.creation_date).toLocaleDateString()}</td>
//                                     <td>
//                                         <button
//                                             onClick={() => openAssignModal(parcel)}
//                                             className="btn btn-sm btn-primary text-black">
//                                             <FaMotorcycle className="inline-block mr-1" />
//                                             Assign tour
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                     {/* 🛵 Assign Rider Modal */}
//                     <dialog id="assignModal" className="modal">
//                         <div className="modal-box max-w-2xl">
//                             <h3 className="text-lg font-bold mb-3">
//                                My Assign Tours:{" "}
//                                 <span className="text-primary">{selectedBooking?.title}</span>
//                             </h3>

//                             {loadingRiders ? (
//                                 <p>Loading riders...</p>
//                             ) : riders.length === 0 ? (
//                                 <p className="text-error">No available assign .</p>
//                             ) : (
//                                 <div className="overflow-x-auto max-h-80 overflow-y-auto">
//                                     <table className="table table-sm">
//                                         <thead>
//                                             <tr>
//                                                 <th>Name</th>
//                                                 <th>Phone</th>
//                                                 <th>Bike Info</th>
//                                                 <th>Action</th>
//                                             </tr>
//                                         </thead>
//                                         <tbody>
//                                             {tours.map((rider) => (
//                                                 <tr key={rider._id}>
//                                                     <td>{rider.name}</td>
//                                                     <td>{rider.phone}</td>
//                                                     <td>
//                                                         {rider.bike_brand} - {rider.bike_registration}
//                                                     </td>
//                                                     <td>
//                                                         <button
//                                                             onClick={() =>
//                                                                 assignRider({
//                                                                     parcelId: selectedBooking._id,
//                                                                     rider,
//                                                                 })
//                                                             }
//                                                             className="btn btn-xs btn-success">
//                                                             Assign
//                                                         </button>
//                                                     </td>
//                                                 </tr>
//                                             ))}
//                                         </tbody>
//                                     </table>
//                                 </div>
//                             )}

//                             <div className="modal-action">
//                                 <form method="dialog">
//                                     <button className="btn">Close</button>
//                                 </form>
//                             </div>
//                         </div>
//                     </dialog>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default  BeAssigned;









// //Tour Guide Dashboard Page (Protected)



// import React from 'react';
// import { useForm } from "react-hook-form";
// import Swal from "sweetalert2";

// import { useState } from "react";

// // import { useLoaderData } from "react-router";
// import useAuth from "../../../hooks/useAuth";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";
// import { useLoaderData } from 'react-router';



// const BeAssigned = () => {
//     const { user } = useAuth();
//     const {
//         register,
//         handleSubmit,
//         reset,
//         formState: { errors },
//     } = useForm();

//     const [selectedRegion, setSelectedRegion] = useState("");
//     const axiosSecure = useAxiosSecure();

//     const serviceCenters = useLoaderData();

//     const regions = [...new Set(serviceCenters.map((s) => s.region))];
//     const districts = serviceCenters
//         .filter((s) => s.region === selectedRegion)
//         .map((s) => s.district);

//     const onSubmit = async (data) => {
//         const riderData = {
//             ...data,
//             name: user?.displayName || "",
//             email: user?.email || "",
//             status: "pending",
//             created_at: new Date().toISOString(),
//         };

//         console.log("Rider Application:", riderData);

//         // axiosSecure.post('/riders', riderData)
//         axiosSecure.post('/be-assign', riderData)
//             .then(res => {
//                 if(res.data.insertedId){
//                     Swal.fire({
//                         icon: "success",
//                         title: "Application Submitted!",
//                         text: "Your application is pending approval.",
//                     });
//                 }
//             })



//         // Send to your backend here
//         reset();
//     };

//     return (
//         <div className="max-w-2xl mx-auto p-6 bg-base-100 rounded-xl shadow">
//             <h2 className="text-2xl font-bold mb-2">My Assigned Tours</h2>
//             {/* <p className="text-gray-500 mb-6">Fill out the form to apply as a delivery rider.</p> */}

//             <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//                 <div className="grid grid-cols-1 gap-4">
//                     {/* Name (read-only) */}
//                     <input
//                         type="text"
//                         value={user?.displayName || ""}
//                         readOnly
//                         className="input input-bordered text-black w-full bg-gray-100"
//                     />

//                     {/* Email (read-only) */}
//                     <input
//                         type="email"
//                         value={user?.email || ""}
//                         readOnly
//                         className="input input-bordered text-black w-full bg-gray-100"
//                     />

//                     {/* Age */}
//                     <input
//                         type="number"
//                         placeholder="Your Age"
//                         className="input input-bordered w-full"
//                         {...register("age", { required: true, min: 18 })}
//                     />
//                     {errors.age && (
//                         <span className="text-red-500 text-sm">You must be 18 or older</span>
//                     )}

//                     {/* Phone */}
//                     <input
//                         type="tel"
//                         placeholder="Phone Number"
//                         className="input input-bordered w-full"
//                         {...register("phone", { required: true })}
//                     />
//                     {errors.phone && (
//                         <span className="text-red-500 text-sm">Phone number is required</span>
//                     )}

//                     {/* National ID */}
//                     <input
//                         type="text"
//                         placeholder="National ID Card Number"
//                         className="input input-bordered w-full"
//                         {...register("nid", { required: true })}
//                     />
//                     {errors.nid && (
//                         <span className="text-red-500 text-sm">NID is required</span>
//                     )}

//                     {/* Region */}
//                     <select
//                         className="select select-bordered w-full"
//                         {...register("region", { required: true })}
//                         onChange={(e) => setSelectedRegion(e.target.value)}
//                     >
//                         <option value="">Select Region</option>
//                         {regions.map((region, idx) => (
//                             <option key={idx} value={region}>
//                                 {region}
//                             </option>
//                         ))}


//                         {/* <option value="">Select Region</option>
//                         {regions.map((region, idx) => (
//                             <option key={idx} value={region}>
//                                 {region}
//                             </option>
//                         ))} */}

//                     </select>
//                     {errors.region && <span className="text-red-500 text-sm">Region is required</span>}

//                     {/* District */}
//                     <select
//                         className="select select-bordered w-full"
//                         {...register("district", { required: true })}
//                         disabled={!selectedRegion}
//                     >
//                         <option value="">Select District</option>
//                         {districts.map((district, idx) => (
//                             <option key={idx} value={district}>
//                                 {district}
//                             </option>
//                         ))}


//                         {/* <option value="">Select District</option>
//                         {districts.map((district, idx) => (
//                             <option key={idx} value={district}>
//                                 {district}
//                             </option>
//                         ))} */}
//                     </select>
//                     {errors.district && <span className="text-red-500 text-sm">District is required</span>}

//                     {/* Bike Brand */}
//                     <input
//                         type="text"
//                         placeholder="Bike Brand (e.g., Yamaha FZ)"
//                         className="input input-bordered w-full"
//                         {...register("bike_brand", { required: true })}
//                     />
//                     {errors.bike_brand && (
//                         <span className="text-red-500 text-sm">Bike brand is required</span>
//                     )}

//                     {/* Bike Registration */}
//                     <input
//                         type="text"
//                         placeholder="Bike Registration Number"
//                         className="input input-bordered w-full"
//                         {...register("bike_registration", { required: true })}
//                     />
//                     {errors.bike_registration && (
//                         <span className="text-red-500 text-sm">Registration number is required</span>
//                     )}

//                     {/* Additional Info (optional) */}
//                     <textarea
//                         placeholder="Additional information (optional)"
//                         className="textarea textarea-bordered w-full"
//                         {...register("note")}
//                     ></textarea>
//                 </div>

//                 <button type="submit" className="btn btn-primary text-black w-full mt-4">
//                     Submit Assigned Application
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default BeAssigned;









// // import React from 'react';

// // const BeAssigned = () => {
// //     return (
// //         <div>
            
// //         </div>
// //     );
// // };

// // export default BeAssigned;