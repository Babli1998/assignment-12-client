


import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const BeGuide = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    // const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedPackageName, setSelectedPackageName] = useState("");


    // ✅ Get expertise categories from secure GET API
    const { data: guideOptions = [], isLoading, isError } = useQuery({
        queryKey: ["guideOptions"],
        queryFn: async () => {
            // const res = await axiosSecure.get("/guides");

            const res = await axiosSecure.get("/be-guide");

            return res.data;
        },
    });

    // ✅ Form Submit
    const onSubmit = async (data) => {
        const guideData = {
            ...data,
            name: user?.displayName || "",
            // add
            photo: user?.photoURL,
                // add end
            email: user?.email || "",
            status: "pending",
            // delivery-status: "not-collected",


            // created_at: new Date().toISOString(),
            date: new Date().toISOString(),
        };

        try {
            const res = await axiosSecure.post("/guides", guideData);
            if (res.data.insertedId) {
                Swal.fire({
                    icon: "success",
                    title: "Application Submitted!",
                    text: "Your guide application is pending approval.",
                });
                reset();
                // setSelectedCategory("");

                setSelectedPackageName("");
            }


        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Submission Failed",
                text: "Please try again later.",
            });
        }

      
    };

    if (isLoading) {
        return <div className="text-center py-10">Loading expertise options...</div>;
    }
    if (isError) {
        return <div className="text-center text-red-500 py-10">Failed to load categories.</div>;
    }



    //  const onSubmit = async (data) => {
    //     const guideData = {
    //         ...data,
    //         name: user?.displayName || "",
    //         email: user?.email || "",
    //         status: "pending",
    //         created_at: new Date().toISOString(),
    //     };

    //     console.log("guide Application:", guideData);

    //     axiosSecure.post('/guides', guideData)
    //         .then(res => {
    //             if(res.data.insertedId){
    //                 Swal.fire({
    //                     icon: "success",
    //                     title: "Application Submitted!",
    //                     text: "Your application is pending approval.",
    //                 });
    //             }
    //         })



    //     // Send to your backend here
    //     reset();
    // };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-base-100 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-2">Become a Guide</h2>
            <p className="text-gray-500 mb-6">Fill out the form to apply as a local guide.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                    {/* Name */}
                    <input
                        type="text"
                        value={user?.displayName || ""}
                        readOnly
                        className="input input-bordered text-black w-full bg-gray-100"
                    />

                    {/* photo */}

                     <div>
          <label className="font-medium"> Image URL</label>
          <input
            type="text"
            value={user?.photoURL || ''}

            // value={user?.image }
            // readOnly
            className="input input-bordered w-full"
          />
        </div>

              {/* end */}


                    {/* Email */}
                    <input
                        type="email"
                        value={user?.email || ""}
                        readOnly
                        className="input input-bordered text-black w-full bg-gray-100"
                    />

                    {/* Age */}
                    <input
                        type="number"
                        placeholder="Your Age"
                        className="input input-bordered w-full"
                        {...register("age", { required: true, min: 18 })}
                    />
                    {errors.age && (
                        <span className="text-red-500 text-sm">You must be 18 or older</span>
                    )}

                    {/* Phone */}
                    <input
                        type="tel"
                        placeholder="Phone Number"
                        className="input input-bordered w-full"
                        {...register("phone", { required: true })}
                    />
                    {errors.phone && (
                        <span className="text-red-500 text-sm">Phone number is required</span>
                    )}

                    {/* National ID */}
                    <input
                        type="text"
                        placeholder="National ID Card Number"
                        className="input input-bordered w-full"
                        {...register("nid", { required: true })}
                    />
                    {errors.nid && (
                        <span className="text-red-500 text-sm">NID is required</span>
                    )}

               
                    {/* <select
                        className="select select-bordered w-full"
                        {...register("expertise", { required: true })}
                        value={selectedPackageName}
                        onChange={(e) => setSelectedPackageName(e.target.value)}
                    >
                        <option value=""> PackageName</option>
                        {guideOptions.map((opt, idx) => (
                            <option key={idx} value={opt.category}>
                                {opt.category}
                            </option>
                        ))}
                    </select>
                    {errors.expertise && (
                        <span className="text-red-500 text-sm">Expertise is required</span>
                    )} */}



                    {/* Working Hours */}
                    <input
                        type="text"
                        placeholder="Preferred Working Hours (e.g., 9AM - 5PM)"
                        className="input input-bordered w-full"
                        {...register("working_hours", { required: true })}
                    />
                    {errors.working_hours && (
                        <span className="text-red-500 text-sm">Working hours required</span>
                    )}

                    {/* Additional Info */}
                    <textarea
                        placeholder="Additional information (optional)"
                        className="textarea textarea-bordered w-full"
                        {...register("note")}
                    ></textarea>
                </div>

                <button type="submit" className="btn btn-primary text-black w-full mt-4">
                    Submit Guide Application
                </button>
            </form>
        </div>
    );
};

export default BeGuide;




//chat
// import { useForm } from "react-hook-form";
// import Swal from "sweetalert2";
// import { useEffect, useState } from "react";

// import { useQuery } from "@tanstack/react-query";
// import useAuth from "../../../hooks/useAuth";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";

// const BeGuide = () => {
//     const { user } = useAuth();
//     const axiosSecure = useAxiosSecure();

//     const {
//         register,
//         handleSubmit,
//         reset,
//         formState: { errors },
//     } = useForm();

//     // const [selectedPackageName, setSelectedPackageName] = useState("");

//     // ✅ Get expertise categories from secure GET API
//     // const { data: guideOptions = [], isLoading, isError } = useQuery({

//     const { data: guides = [] } = useQuery({
//         queryKey: ["guideOptions"],
//         queryFn: async () => {
//             const res = await axiosSecure.get("/be-guide");
//             return res.data;
//         },
//     });

//     // ✅ Form Submit
//     const onSubmit = async (data) => {
//         const guideData = {
//             ...data,
//             name: user?.displayName || "",
//             email: user?.email || "",
//             status: "pending",
//             created_at: new Date().toISOString(),
//         };

//         console.log("guide Application:", guideData);

//         axiosSecure.post('/guides', guideData)
//             .then(res => {
//                 if (res.data.insertedId) {
//                     Swal.fire({
//                         icon: "success",
//                         title: "Application Submitted!",
//                         text: "Your application is pending approval.",
//                     });
//                 }
//             });

//         reset();
//         setSelectedPackageName("");
//     };

//     return (
//         <div className="max-w-2xl mx-auto p-6 bg-base-100 rounded-xl shadow">
//             <h2 className="text-2xl font-bold mb-2">Become a Guide</h2>
//             <p className="text-gray-500 mb-6">Fill out the form to apply as a local guide.</p>

//             <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//                 <div className="grid grid-cols-1 gap-4">
//                     {/* Name */}
//                     <input
//                         type="text"
//                         value={user?.displayName || ""}
//                         readOnly
//                         className="input input-bordered text-black w-full bg-gray-100"
//                     />

//                     {/* Email */}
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

//                     {/* Expertise Category from GET API */}
//                     {/* <select
//                         className="select select-bordered w-full"
//                         {...register("expertise", { required: true })}
//                         value={selectedPackageName}
//                         onChange={(e) => setSelectedPackageName(e.target.value)}
//                     >
//                         <option value="">PackageName</option>
//                         {guideOptions.map((opt, idx) => (
//                             <option key={idx} value={opt.category}>
//                                 {opt.category}
//                             </option>
//                         ))}
//                     </select>
//                     {errors.expertise && (
//                         <span className="text-red-500 text-sm">Expertise is required</span>
//                     )} */}

//                     {/* Working Hours */}
//                     <input
//                         type="text"
//                         placeholder="Preferred Working Hours (e.g., 9AM - 5PM)"
//                         className="input input-bordered w-full"
//                         {...register("working_hours", { required: true })}
//                     />
//                     {errors.working_hours && (
//                         <span className="text-red-500 text-sm">Working hours required</span>
//                     )}

//                     {/* Additional Info */}
//                     <textarea
//                         placeholder="Additional information (optional)"
//                         className="textarea textarea-bordered w-full"
//                         {...register("note")}
//                     ></textarea>
//                 </div>

//                 <button type="submit" className="btn btn-primary text-black w-full mt-4">
//                     Submit Guide Application
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default BeGuide;











// import { useForm } from "react-hook-form";
// import Swal from "sweetalert2";
// import { useState } from "react";
// import useAuth from "../../../hooks/useAuth";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";

// const BeGuide = () => {
//     const { user } = useAuth();
//     const axiosSecure = useAxiosSecure();
//     const {
//         register,
//         handleSubmit,
//         reset,
//         formState: { errors },
//     } = useForm();

//     const onSubmit = async (data) => {
//         const guideData = {
//             ...data,
//             name: user?.displayName || "",
//             email: user?.email || "",
//             status: "pending",
//             created_at: new Date().toISOString(),
//         };

//         try {
//             const res = await axiosSecure.post('/guides', guideData);
//             if (res.data.insertedId) {
//                 Swal.fire({
//                     icon: "success",
//                     title: "Application Submitted!",
//                     text: "Your guide application is pending approval.",
//                 });
//                 reset();
//             }
//         } catch (error) {
//             Swal.fire({
//                 icon: "error",
//                 title: "Submission Failed",
//                 text: "Please try again later.",
//             });
//         }
//     };

//     return (
//         <div className="max-w-2xl mx-auto p-6 bg-base-100 rounded-xl shadow">
//             <h2 className="text-2xl font-bold mb-2">Become a Guide</h2>
//             <p className="text-gray-500 mb-6">Fill out the form to apply as a local guide.</p>

//             <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//                 <div className="grid grid-cols-1 gap-4">
//                     {/* Name */}
//                     <input
//                         type="text"
//                         value={user?.displayName || ""}
//                         readOnly
//                         className="input input-bordered text-black w-full bg-gray-100"
//                     />

//                     {/* Email */}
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

//                     {/* Expertise Areas */}
//                     <input
//                         type="text"
//                         placeholder="Your Expertise (e.g., History, Local Culture)"
//                         className="input input-bordered w-full"
//                         {...register("expertise", { required: true })}
//                     />
//                     {errors.expertise && (
//                         <span className="text-red-500 text-sm">Expertise is required</span>
//                     )}

//                     {/* Working Hours */}
//                     <input
//                         type="text"
//                         placeholder="Preferred Working Hours (e.g., 9AM - 5PM)"
//                         className="input input-bordered w-full"
//                         {...register("working_hours", { required: true })}
//                     />
//                     {errors.working_hours && (
//                         <span className="text-red-500 text-sm">Working hours required</span>
//                     )}

//                     {/* Additional Info */}
//                     <textarea
//                         placeholder="Additional information (optional)"
//                         className="textarea textarea-bordered w-full"
//                         {...register("note")}
//                     ></textarea>
//                 </div>

//                 <button type="submit" className="btn btn-primary text-black w-full mt-4">
//                     Submit Guide Application
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default BeGuide;
