




import { useQuery } from '@tanstack/react-query';

import { Link } from 'react-router';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import useAuth from '../../../../hooks/useAuth';
import Loading from '../../../../routes/Loading';

const OurPakage = () => {

  //next add
  const {user} = useAuth()

  //next add end
  const axiosSecure = useAxiosSecure();

  const { data: packages = [], isLoading } = useQuery({
    queryKey: ['pakage'],
    queryFn: async () => {
      // const res = await axiosSecure.get('/tours');
        // const res = await axiosSecure.get(`/tours?email=${user?.email}`);


      const res = await axiosSecure.get(`/pakages`);

      // /my-bookings?email=${user?.email}

      return res.data;
    },
  });

  // if (isLoading) return <div className="text-center py-10">Loading...</div>;

  if (isLoading) return <div className="text-center py-10"><Loading></Loading></div>;

  return (
    <div className="py-10 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">🌏 Our Packages</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {packages.map(pkg => (
          <div key={pkg._id} className="card bg-base-100 shadow-xl">
            <figure>
              {/* <img src={pkg.image} alt={pkg.title} className="h-52 w-full object-cover" /> */}
              {/* <img src={pkg.touristImage} alt={pkg.title} className="h-52 w-full object-cover" /> */}


              <img src={pkg.photo} alt={pkg.TourTitle} className="h-52 w-full object-cover" />

              </figure>
            <div className="card-body">
              {/* <h2 className="card-title">{pkg.tripTitle}</h2> */}
              
              <h2 className="card-title">{pkg.TripTitle}</h2>

              <h2 className="card-title">{pkg.TourType}</h2>

                <p><strong>Price:</strong> ৳{pkg.Price}</p>
              {/* <p><strong>Type:</strong> {pkg.type}</p> */}
              {/* <p><strong>Price:</strong> ৳{pkg.price}</p> */}
                {/* <h2 className="card-title">{pkg.title}</h2> */}

            
              <div className="card-actions justify-end">

                {/* <Link to={`/pakage/${pkg._id}`}> */}

                <Link to={`/viewDetails/${pkg._id}`}>
                  <button className="btn btn-primary">View Details</button>
                </Link>
                
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurPakage;



//thik 29


// import { useQuery } from '@tanstack/react-query';

// import { Link } from 'react-router';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import useAuth from '../../../../hooks/useAuth';
// import Loading from '../../../../routes/Loading';

// const OurPakage = () => {

//   //next add
//   const {user} = useAuth()

//   //next add end
//   const axiosSecure = useAxiosSecure();

//   const { data: packages = [], isLoading } = useQuery({
//     queryKey: ['pakage'],
//     queryFn: async () => {
//       // const res = await axiosSecure.get('/tours');
//         // const res = await axiosSecure.get(`/tours?email=${user?.email}`);


//       const res = await axiosSecure.get(`/pakages`);

//       // /my-bookings?email=${user?.email}

//       return res.data;
//     },
//   });

//   // if (isLoading) return <div className="text-center py-10">Loading...</div>;

//   if (isLoading) return <div className="text-center py-10"><Loading></Loading></div>;

//   return (
//     <div className="py-10 px-4 max-w-7xl mx-auto">
//       <h2 className="text-3xl font-bold text-center mb-8">🌏 Our Packages</h2>
//       <div className="grid md:grid-cols-3 gap-8">
//         {packages.map(pkg => (
//           <div key={pkg._id} className="card bg-base-100 shadow-xl">
//             <figure>
//               {/* <img src={pkg.image} alt={pkg.title} className="h-52 w-full object-cover" /> */}


//               {/* <img src={pkg.touristImage} alt={pkg.title} className="h-52 w-full object-cover" /> */}


//               <img src={pkg.photo} alt={pkg.TourTitle} className="h-52 w-full object-cover" />

//               </figure>
//             <div className="card-body">
//               {/* <h2 className="card-title">{pkg.tripTitle}</h2> */}
              
//               <h2 className="card-title">{pkg.TripTitle}</h2>

//               <h2 className="card-title">{pkg.TourType}</h2>

//                 <p><strong>Price:</strong> ৳{pkg.Price}</p>
//               {/* <p><strong>Type:</strong> {pkg.type}</p> */}
//               {/* <p><strong>Price:</strong> ৳{pkg.price}</p> */}
//                 {/* <h2 className="card-title">{pkg.title}</h2> */}

            
//               <div className="card-actions justify-end">

//                 {/* <Link to={`/pakage/${pkg._id}`}> */}

//                 <Link to={`/viewDetails/${pkg._id}`}>
//                   <button className="btn btn-primary">View Details</button>
//                 </Link>
                
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default OurPakage;





//step last

// import { useQuery } from '@tanstack/react-query';
// import { useForm } from 'react-hook-form';

// import Swal from 'sweetalert2';
// import { Link } from 'react-router';
// // import Loading from '../../../../routes/Loading';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import Loading from '../../../../routes/Loading';

// const PakageManager = () => {
//   const axiosSecure = useAxiosSecure();
//   const { register, handleSubmit, reset } = useForm();

//   // ✅ Fetch 3 random packages
//   const { data: packages = [], isLoading, refetch } = useQuery({
//     queryKey: ['pakage'],
//     queryFn: async () => {
//       const res = await axiosSecure.get('/pakages'); // Backend should use $sample
//       return res.data;
//     },
//     refetchOnWindowFocus: true,
//   });

//   // ✅ Handle form submit to POST new package
//   const onSubmit = async (data) => {
//     const packageData = {
//       tripTitle: data.tripTitle,
//       tourType: data.tourType,
//       tourPrice: parseFloat(data.tourPrice),
//       image: data.image,
//     };

//     try {
//       const res = await axiosSecure.post('/pakages', packageData);
//       if (res.data.insertedId) {
//         Swal.fire('Success!', 'Package added successfully!', 'success');
//         reset();
//         refetch(); // refresh random 3 cards
//       }
//     } catch (error) {
//       Swal.fire('Error', 'Failed to add package', 'error');
//     }
//   };

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-10">
//       <h2 className="text-3xl font-bold text-center mb-8">🌏 Our Packages</h2>

//       {/* ================== Package Form (POST) ================== */}
//       <div className="bg-white shadow-md rounded p-6 mb-10 max-w-xl mx-auto">
//         <h3 className="text-xl font-semibold mb-4">➕ Add New Package</h3>
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//           <div>
//             <label className="block mb-1">Trip Title</label>
//             <input {...register('tripTitle', { required: true })} className="input input-bordered w-full" />
//           </div>

//           <div>
//             <label className="block mb-1">Tour Type</label>
//             <select {...register('tourType', { required: true })} className="select select-bordered w-full">
//               <option value="">Select Type</option>
//               <option value="Adventure">Adventure</option>
//               <option value="Cultural">Cultural</option>
//               <option value="Nature">Nature</option>
//               <option value="Beach">Beach</option>
//               <option value="Heritage">Heritage</option>
//             </select>
//           </div>

//           <div>
//             <label className="block mb-1">Tour Price (৳)</label>
//             <input type="number" {...register('tourPrice', { required: true })} className="input input-bordered w-full" />
//           </div>

//           <div>
//             <label className="block mb-1">Image URL</label>
//             <input {...register('image', { required: true })} className="input input-bordered w-full" />
//           </div>

//           <button type="submit" className="btn btn-primary w-full">Add Package</button>
//         </form>
//       </div>

//       {/* ================== Package List (GET) ================== */}
//       <div>
//         <h3 className="text-2xl font-semibold mb-6 text-center">🎒 3 Random Packages (Every Visit)</h3>

//         {isLoading ? (
//           <div className="text-center py-10"><Loading /></div>
//         ) : (
//           <div className="grid md:grid-cols-3 gap-8">
//             {packages.map(pkg => (
//               <div key={pkg._id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition duration-300">
//                 <figure>
//                   <img src={pkg.image} alt={pkg.tripTitle} className="h-52 w-full object-cover rounded-t-xl" />
//                 </figure>
//                 <div className="card-body">
//                   <h2 className="card-title">{pkg.tripTitle}</h2>
//                   <p className="text-sm text-gray-600">🧭 Type: <strong>{pkg.tourType}</strong></p>
//                   <p className="text-sm text-gray-600">💰 Price: <strong>৳{pkg.tourPrice}</strong></p>
//                   <div className="card-actions justify-end mt-4">
//                     <Link to={`/viewDetails/${pkg._id}`}>
//                       <button className="btn btn-primary">View Details</button>
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PakageManager;










//step3
// import { useQuery } from '@tanstack/react-query';

// import { Link } from 'react-router';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import useAuth from '../../../../hooks/useAuth';
// import Loading from '../../../../routes/Loading';

// const OurPakage = () => {

//   //next add
//   const {user} = useAuth()

//   //next add end
//   const axiosSecure = useAxiosSecure();

//   const { data: packages = [], isLoading } = useQuery({
//     queryKey: ['pakage'],
//     queryFn: async () => {
//       // const res = await axiosSecure.get('/tours');
//         // const res = await axiosSecure.get(`/tours?email=${user?.email}`);

//        //change guides
//       // const res = await axiosSecure.get(`/guides?email=${user?.email}`);

//       const res = await axiosSecure.get(`/pakages`);

//       // /my-bookings?email=${user?.email}

//       return res.data;
//     },
//   });

//   // if (isLoading) return <div className="text-center py-10">Loading...</div>;

//   if (isLoading) return <div className="text-center py-10"><Loading></Loading></div>;

//   return (
//     <div className="py-10 px-4 max-w-7xl mx-auto">
//       <h2 className="text-3xl font-bold text-center mb-8">🌏 Our Packages</h2>
//       <div className="grid md:grid-cols-3 gap-8">
//         {packages.map(pkg => (
//           <div key={pkg._id} className="card bg-base-100 shadow-xl">
//             <figure>
//               <img src={pkg.image} alt={pkg.title} className="h-52 w-full object-cover" />

//               </figure>
//             <div className="card-body">
//               <h2 className="card-title">{pkg.title}</h2>
//               <p><strong>Type:</strong> {pkg.type}</p>
//               <p><strong>Price:</strong> ৳{pkg.price}</p>
//               <div className="card-actions justify-end">

//                 {/* <Link to={`/pakage/${pkg._id}`}> */}

//                 <Link to={`/viewDetails/${pkg._id}`}>
//                   <button className="btn btn-primary">View Details</button>
//                 </Link>
                
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default OurPakage;






// import { useQuery } from '@tanstack/react-query';
// import { Link } from 'react-router';

// import useAuth from '../../../../hooks/useAuth';
// import useAxios from '../../../../hooks/useAxios';
// import Loading from '../../../../routes/Loading';

// const OurPakage = () => {
//   const { user } = useAuth();

//   const axios = useAxios(); // updated here

//   const { data: packages = [], isLoading } = useQuery({
//     queryKey: ['pakage'],
//     queryFn: async () => {

//       // const res = await axios.get(`https://server-tour.vercel.app/pakages`);
//       const res = await axios.get(`/pakages`);

//       // const res = await axios.get('https://server-tour.vercel.app/pakages');
//       return res.data;
//     },
//   });

//   if (isLoading) return <div className="text-center py-10"><Loading /></div>;

//   return (
//     <div className="py-10 px-4 max-w-7xl mx-auto">
//       <h2 className="text-3xl font-bold text-center mb-8">🌏 Our Packages</h2>
//       <div className="grid md:grid-cols-3 gap-8">
//         {packages.map(pkg => (
//           <div key={pkg._id} className="card bg-base-100 shadow-xl">
//             <figure>
//               <img src={pkg.image} alt={pkg.title} className="h-52 w-full object-cover" />
//             </figure>
//             <div className="card-body">
//               <h2 className="card-title">{pkg.title}</h2>
//               <p><strong>Type:</strong> {pkg.type}</p>
//               <p><strong>Price:</strong> ৳{pkg.price}</p>
//               <div className="card-actions justify-end">
//                 <Link to={`/viewDetails/${pkg._id}`}>
//                   <button className="btn btn-primary">View Details</button>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default OurPakage;






// //2 chat//thik

// import { useQuery } from '@tanstack/react-query';

// import { Link } from 'react-router';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import useAuth from '../../../../hooks/useAuth';
// import Loading from '../../../../routes/Loading';

// const OurPakage = () => {

//   //next add
//   const {user} = useAuth()

//   //next add end
//   const axiosSecure = useAxiosSecure();

//   const { data: packages = [], isLoading } = useQuery({
//     queryKey: ['pakage'],
//     queryFn: async () => {
//       // const res = await axiosSecure.get('/tours');
//         // const res = await axiosSecure.get(`/tours?email=${user?.email}`);

//        //change guides
//       // const res = await axiosSecure.get(`/guides?email=${user?.email}`);

//       const res = await axiosSecure.get(`/guides`);

//       // /my-bookings?email=${user?.email}

//       return res.data;
//     },
//   });

//   // if (isLoading) return <div className="text-center py-10">Loading...</div>;

//   if (isLoading) return <div className="text-center py-10"><Loading></Loading></div>;

//   return (
//     <div className="py-10 px-4 max-w-7xl mx-auto">
//       <h2 className="text-3xl font-bold text-center mb-8">🌏 Our Packages</h2>
//       <div className="grid md:grid-cols-3 gap-8">
//         {packages.map(pkg => (
//           <div key={pkg._id} className="card bg-base-100 shadow-xl">
//             <figure>
//               <img src={pkg.image} alt={pkg.title} className="h-52 w-full object-cover" />

//               </figure>
//             <div className="card-body">
//               <h2 className="card-title">{pkg.title}</h2>
//               <p><strong>Type:</strong> {pkg.type}</p>
//               <p><strong>Price:</strong> ৳{pkg.price}</p>
//               <div className="card-actions justify-end">

//                 {/* <Link to={`/pakage/${pkg._id}`}> */}

//                 <Link to={`/viewDetails/${pkg._id}`}>
//                   <button className="btn btn-primary">View Details</button>
//                 </Link>
                
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default OurPakage;




//level1

// // //2 chat//thik

// import { useQuery } from '@tanstack/react-query';

// import { Link } from 'react-router';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import useAuth from '../../../../hooks/useAuth';
// import Loading from '../../../../routes/Loading';

// const OurPakage = () => {

//   //next add
//   const {user} = useAuth()

//   //next add end
//   const axiosSecure = useAxiosSecure();

//   const { data: packages = [], isLoading } = useQuery({
//     queryKey: ['pakage'],
//     queryFn: async () => {
//       // const res = await axiosSecure.get('/tours');
        

//         const res = await axiosSecure.get(`/tours?email=${user?.email}`);

       
//       // const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//       // /my-bookings?email=${user?.email}

//       return res.data;
//     },
//   });

//   // if (isLoading) return <div className="text-center py-10">Loading...</div>;

//   if (isLoading) return <div className="text-center py-10"><Loading></Loading></div>;

//   return (
//     <div className="py-10 px-4 max-w-7xl mx-auto">
//       <h2 className="text-3xl font-bold text-center mb-8">🌏 Our Packages</h2>
//       <div className="grid md:grid-cols-3 gap-8">
//         {packages.map(pkg => (
//           <div key={pkg._id} className="card bg-base-100 shadow-xl">
//             <figure>
//               <img src={pkg.image} alt={pkg.title} className="h-52 w-full object-cover" />

//               </figure>
//             <div className="card-body">
//               <h2 className="card-title">{pkg.title}</h2>
//               <p><strong>Type:</strong> {pkg.type}</p>
//               <p><strong>Price:</strong> ৳{pkg.price}</p>
//               <div className="card-actions justify-end">

//                 {/* <Link to={`/pakage/${pkg._id}`}> */}

//                 <Link to={`/viewDetails/${pkg._id}`}>
//                   <button className="btn btn-primary">View Details</button>
//                 </Link>
                
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default OurPakage;


//thik double
// import { useQuery } from '@tanstack/react-query';

// import { Link } from 'react-router';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';

// const OurPakage = () => {
//   const axiosSecure = useAxiosSecure();

//   const { data: packages = [], isLoading } = useQuery({
//     queryKey: ['pakage'],
//     queryFn: async () => {
//       const res = await axiosSecure.get('/tours');
//         // const res = await axiosSecure.get('/tours?email=${user.email}');


//       // const res = await axiosSecure.get(`/tours?email=${user.email}`);
//       // const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//       // /my-bookings?email=${user?.email}
//       return res.data;
//     },
//   });

//   if (isLoading) return <div className="text-center py-10">Loading...</div>;

//   return (
//     <div className="py-10 px-4 max-w-7xl mx-auto">
//       <h2 className="text-3xl font-bold text-center mb-8">🌏 Our Packages</h2>
//       <div className="grid md:grid-cols-3 gap-8">
//         {packages.map(pkg => (
//           <div key={pkg._id} className="card bg-base-100 shadow-xl">
//             <figure>
//               <img src={pkg.image} alt={pkg.title} className="h-52 w-full object-cover" />
//             </figure>
//             <div className="card-body">
//               <h2 className="card-title">{pkg.title}</h2>
//               <p><strong>Type:</strong> {pkg.type}</p>
//               <p><strong>Price:</strong> ৳{pkg.price}</p>
//               <div className="card-actions justify-end">
//                 {/* <Link to={`/pakage/${pkg._id}`}> */}
//                 <Link to={`/viewDetails/${pkg._id}`}>
//                   <button className="btn btn-primary">View Details</button>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default OurPakage;







// //module //thik
// import React from 'react';
// import useAuth from '../../../../hooks/useAuth';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';

// const OurPakage = () => {

//   const user = useAuth();
//   const axiosSecure = useAxiosSecure();

//   const { data:pakages=[] } = useQuery({
//     queryKey : ['pakages', user.email],
//     queryFn: async() => {
//       const res = await axiosSecure.get(`/tours?email=${user.email}`);
//       // const res = await axiosSecure.get(`/pakages?email=${user.email}`);
//         return res.data;
      
//     }

//   })
// console.log(pakages)


//   return (
//     <div>
//       {pakages.length}
//     </div>
//   );
// };

// export default OurPakage;


































// // import React from 'react';
// // import { useLoaderData } from 'react-router';


// // const OurPakage = () => {

// //     const pakage = useLoaderData();
// //     console.log(pakage);

// //     const {_id, title,type,price,image} = pakage;

// //     return (


// //         <div>
            
// //           <div className="card card-side bg-red-50 shadow-sm">
// //   <figure>
// //     <img
// //       src={image}
// //       alt="" />
// //   </figure>
// //   <div className="card-body font-bold text-2xl">
// //     <h2 className="card-title">Title: {title}</h2>
// //     <p> TraveTrip: {type}</p>
// //     <p> Price: {price}</p>

    
// //     <p>{}</p>
// //     <div className="card-actions justify-end">
// //       <button className="btn btn-primary">X</button>
// //     </div>
  
// //   </div>
// // </div> 


// //         </div>
// //     );
// // };

// // export default OurPakage;





// //4
// // import React, { useEffect, useState, useContext } from 'react';
// // import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
// // import { Link, useNavigate } from 'react-router';
// // import { FacebookShareButton } from 'react-share';
// // import 'react-tabs/style/react-tabs.css';
// // import { AuthContext } from '../../../../contexts/AuthContext';
// // // import { AuthContext } from '../context/AuthProvider'; // for checking login

// // const OurPakage = () => {
// //   const [packages, setPackages] = useState([]);
// //   const [guides, setGuides] = useState([]);
// //   const [stories, setStories] = useState([]);
// //   const { user } = useContext(AuthContext);
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     fetch('https://server-tour.vercel.app/api/packages')
// //       .then(res => res.json())
// //       .then(data => setPackages(data));

// //     fetch('https://server-tour.vercel.app/api/guides')
// //       .then(res => res.json())
// //       .then(data => setGuides(data));

// //     fetch('https://server-tour.vercel.app/api/stories')
// //       .then(res => res.json())
// //       .then(data => setStories(data));
// //   }, []);

// //   const handleShare = (story) => {
// //     if (!user) {
// //       navigate('/login');
// //     }
// //   };

// //   return (
// //     <div className="max-w-6xl mx-auto px-4 py-8">
// //       <h2 className="text-3xl font-bold text-center mb-6">Tourism & Travel Guide</h2>

// //       {/* Tabs Section */}
// //       <Tabs>
// //         <TabList>
// //           <Tab>Our Packages</Tab>
// //           <Tab>Meet Our Tour Guides</Tab>
// //         </TabList>

// //         {/* Packages */}
// //         <TabPanel>
// //           <div className="grid md:grid-cols-3 gap-6 mt-6">
// //             {packages.map(pkg => (
// //               <div key={pkg._id} className="shadow-md p-4 rounded-md border">
// //                 <img src={pkg.photo} className="w-full h-48 object-cover rounded-md" />
// //                 <h3 className="text-lg font-bold mt-2">{pkg.tripTitle}</h3>
// //                 <p className="text-sm text-gray-600">{pkg.tourType}</p>
// //                 <p className="text-blue-600 font-bold mt-1">${pkg.price}</p>
// //                 <Link to={`/package/${pkg._id}`}>
// //                   <button className="bg-blue-500 text-white px-4 py-2 rounded mt-2">
// //                     View Package
// //                   </button>
// //                 </Link>
// //               </div>
// //             ))}
// //           </div>
// //         </TabPanel>

// //         {/* Tour Guides */}
// //         <TabPanel>
// //           <div className="grid md:grid-cols-3 gap-6 mt-6">
// //             {guides.map(guide => (
// //               <div key={guide._id} className="shadow-md p-4 rounded-md border">
// //                 <img src={guide.photo} className="w-full h-48 object-cover rounded-md" />
// //                 <h3 className="text-lg font-bold mt-2">{guide.name}</h3>
// //                 <p className="text-gray-600">{guide.experience} years experience</p>
// //                 <Link to={`/guide/${guide._id}`}>
// //                   <button className="bg-green-500 text-white px-4 py-2 rounded mt-2">
// //                     View Details
// //                   </button>
// //                 </Link>
// //               </div>
// //             ))}
// //           </div>
// //         </TabPanel>
// //       </Tabs>

// //       {/* Tourist Stories Section */}
// //       <div className="mt-12">
// //         <h3 className="text-2xl font-semibold mb-4">Tourist Stories</h3>
// //         <div className="grid md:grid-cols-2 gap-6">
// //           {stories.map(story => (
// //             <div key={story._id} className="border p-4 rounded-lg shadow-md">
// //               <h4 className="text-lg font-bold mb-1">{story.title}</h4>
// //               <p className="text-gray-700 mb-2">{story.description.slice(0, 100)}...</p>
// //               <div className="flex items-center justify-between">
// //                 <p className="text-sm text-gray-500">By {story.author}</p>
// //                 {user ? (
// //                   <FacebookShareButton
// //                     url={`https://your-site.com/story/${story._id}`}
// //                     quote={story.title}
// //                   >
// //                     <button className="text-blue-600">Share</button>
// //                   </FacebookShareButton>
// //                 ) : (
// //                   <button onClick={() => handleShare(story)} className="text-blue-600">
// //                     Share
// //                   </button>
// //                 )}
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         <div className="mt-6 text-center">
// //           <Link to="/all-stories">
// //             <button className="bg-purple-600 text-white px-6 py-2 rounded">
// //               All Stories
// //             </button>
// //           </Link>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default OurPakage;


// //5

// // import React, { useContext } from 'react';
// // import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
// // import { Link, useNavigate } from 'react-router';
// // import { FacebookShareButton } from 'react-share';
// // import { useQuery } from '@tanstack/react-query';
// // import 'react-tabs/style/react-tabs.css';
// // import { AuthContext } from '../../../../contexts/AuthContext';

// // const fetchData = async (endpoint) => {
// //   const res = await fetch(`https://server-tour.vercel.app/tours/${endpoint}`);
// //   if (!res.ok) throw new Error('Network response was not ok');
// //   return res.json();
// // };

// // const OurPakage = () => {
// //   const { user } = useContext(AuthContext);
// //   const navigate = useNavigate();

// //   const { data: packages = [], isLoading: loadingPackages } = useQuery({
// //     queryKey: ['pakages'],
// //     queryFn: () => fetchData('pakages'),
// //   });

// //   const { data: guides = [], isLoading: loadingGuides } = useQuery({
// //     queryKey: ['guides'],
// //     queryFn: () => fetchData('guides'),
// //   });

// //   const { data: stories = [], isLoading: loadingStories } = useQuery({
// //     queryKey: ['stories'],
// //     queryFn: () => fetchData('stories'),
// //   });

// //   const handleShare = (story) => {
// //     if (!user) {
// //       navigate('/login');
// //     }
// //   };

// //   if (loadingPackages || loadingGuides || loadingStories) {
// //     return <div className="text-center py-10">Loading...</div>;
// //   }

// //   return (
// //     <div className="max-w-6xl mx-auto px-4 py-8">
// //       <h2 className="text-3xl font-bold text-center mb-6">Tourism & Travel Guide</h2>

// //       <Tabs>
// //         <TabList>
// //           <Tab>Our Packages</Tab>
// //           <Tab>Meet Our Tour Guides</Tab>
// //         </TabList>

// //         <TabPanel>
// //           <div className="grid md:grid-cols-3 gap-6 mt-6">
// //             {packages.map(pkg => (
// //               <div key={pkg._id} className="shadow-md p-4 rounded-md border">
// //                 <img src={pkg.photo} className="w-full h-48 object-cover rounded-md" />
// //                 <h3 className="text-lg font-bold mt-2">{pkg.tripTitle}</h3>
// //                 <p className="text-sm text-gray-600">{pkg.tourType}</p>
// //                 <p className="text-blue-600 font-bold mt-1">${pkg.price}</p>
// //                 <Link to={`/package/${pkg._id}`}>
// //                   <button className="bg-blue-500 text-white px-4 py-2 rounded mt-2">
// //                     View Package
// //                   </button>
// //                 </Link>
// //               </div>
// //             ))}
// //           </div>
// //         </TabPanel>

// //         <TabPanel>
// //           <div className="grid md:grid-cols-3 gap-6 mt-6">
// //             {guides.map(guide => (
// //               <div key={guide._id} className="shadow-md p-4 rounded-md border">
// //                 <img src={guide.photo} className="w-full h-48 object-cover rounded-md" />
// //                 <h3 className="text-lg font-bold mt-2">{guide.name}</h3>
// //                 <p className="text-gray-600">{guide.experience} years experience</p>
// //                 <Link to={`/guide/${guide._id}`}>
// //                   <button className="bg-green-500 text-white px-4 py-2 rounded mt-2">
// //                     View Details
// //                   </button>
// //                 </Link>
// //               </div>
// //             ))}
// //           </div>
// //         </TabPanel>
// //       </Tabs>

// //       <div className="mt-12">
// //         <h3 className="text-2xl font-semibold mb-4">Tourist Stories</h3>
// //         <div className="grid md:grid-cols-2 gap-6">
// //           {stories.map(story => (
// //             <div key={story._id} className="border p-4 rounded-lg shadow-md">
// //               <h4 className="text-lg font-bold mb-1">{story.title}</h4>
// //               <p className="text-gray-700 mb-2">{story.description.slice(0, 100)}...</p>
// //               <div className="flex items-center justify-between">
// //                 <p className="text-sm text-gray-500">By {story.author}</p>
// //                 {user ? (
// //                   <FacebookShareButton
// //                     url={`https://your-site.com/story/${story._id}`}
// //                     quote={story.title}
// //                   >
// //                     <button className="text-blue-600">Share</button>
// //                   </FacebookShareButton>
// //                 ) : (
// //                   <button onClick={() => handleShare(story)} className="text-blue-600">
// //                     Share
// //                   </button>
// //                 )}
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         <div className="mt-6 text-center">
// //           <Link to="/all-stories">
// //             <button className="bg-purple-600 text-white px-6 py-2 rounded">
// //               All Stories
// //             </button>
// //           </Link>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default OurPakage;









// // import React from 'react';
// // import { useLoaderData } from 'react-router';
// // import OurPakageCard from './OurPakageCard';

// // const OurPakage = () => {
// //   const data = useLoaderData(); // ✅ loader থেকে data আনবে

// //   return (
// //     <div className="bg-[#edf2ed] py-20">
// //       <div className="w-11/12 mx-auto">
// //         <div className="container p-2 mx-auto sm:p-4 dark:text-gray-800">
// //           <div className="overflow-x-auto">
// //             <table className="min-w-full text-xs">
// //               <colgroup>
// //                 <col />
// //                 <col />
// //                 <col />
// //                 <col />
// //                 <col />
// //                 <col className="w-24" />
// //               </colgroup>
// //               <thead className="dark:bg-gray-300">
// //                 <tr className="text-left text-xl">
// //                   <th className="p-3">Photo</th>
// //                   <th className="p-3">Title</th>
// //                   <th className="p-3">Location</th>
// //                   <th className="p-3">LifeStyle</th>
// //                   <th className="p-3"></th>
// //                   <th className="p-3"></th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {data?.map((list) => (
// //                   <OurPakageCard key={list._id} list={list} />
// //                 ))}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default OurPakage;













// //2
// // browse listing e jabe

// // import React, { use } from 'react';
// // import OurPakageCard from './OurPakageCard';


// // const fetchData = fetch("https://server-tour.vercel.app/pakages")
// // .then(res=>res.json())


// // const OurPakage = () => {

// // const data = use(fetchData )


// //     return (

        
// //  <div className="bg-[#edf2ed] py-20">
// // 	 <div className="w-11/12 mx-auto">



// //         <div className="container p-2 mx-auto sm:p-4 dark:text-gray-800">
	
// // 	<div className="overflow-x-auto">
// // 		<table className="min-w-full text-xs">
// // 			<colgroup>
// // 				<col />
// // 				<col />
// // 				<col />
// // 				<col />
// // 				<col />
// // 				<col className="w-24" />
// // 			</colgroup>
// // 			<thead className="dark:bg-gray-300">
// // 				<tr className="text-left text-xl">
// // 					<th className="p-3">Photo</th>
// // 					<th className="p-3">Title</th>
					
// // 					<th className="p-3">Location</th>
// // 					<th className="p-3">LifeStyle</th>
// // 					<th className="p-3"></th>
// // 					<th className="p-3"></th>
					
// // 				</tr>
// // 			</thead>
// // 			<tbody>
// // 				{
// //                   data.map(list => <OurPakageCard key={list._id} list={list}></OurPakageCard>  )
// //                 }
			
// // 			</tbody>
// // 		</table>
// // 	</div>
// // </div>


// //     </div>
// //    </div>
// //   );

    
// // };

// // export default OurPakage;



// //1

// // import React, { use } from 'react';
// // import OurPakageCard from './OurPakageCard';

// // const fetchData = fetch('https://server-tour.vercel.app/pakages')
// // .then(res => res.json())

// // const OurPakage = () => {
// //     const data = use(fetchData)
// //       return (
// //           <div>
              
// //           <div className="bg-[#edf2ed] py-20">
// //      <div className="w-11/12 mx-auto">
  
  
  
// //           <div className="container p-2 mx-auto sm:p-4 dark:text-gray-800">
    
// //     <div className="overflow-x-auto">
// //         <table className="min-w-full text-xs">
// //             <colgroup>
// //                 <col />
// //                 <col />
// //                 <col />
// //                 <col />
// //                 <col />
// //                 <col className="w-24" />
// //             </colgroup>
// //             <thead className="dark:bg-gray-300">
// //                 <tr className="text-left text-xl">
// //                     {/* <th className="p-3">Photo</th> */} 
// //                      <th className="p-3">Title</th>
                    
// //                     <th className="p-3">Location</th>
// //                     <th className="p-3">LifeStyle</th>
// //                     <th className="p-3"></th>
// //                     <th className="p-3"></th>
                    
// //                 </tr>
// //             </thead>
// //             <tbody>
// //                 {
// //                     data.map(list=> <OurPakageCard key={list._id} list={list}></OurPakageCard>  )
// //                   }
            
// //             </tbody>
// //         </table>
// //     </div>
// //   </div>
  
// //           </div>
// //           </div>
// //           </div>
// //       );
// // };

// // export default OurPakage;