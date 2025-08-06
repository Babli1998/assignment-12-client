


import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router'; // ✅ make sure it's from 'react-router-dom'
import useAxiosSecure from '../../../../hooks/useAxiosSecure';


const MeetGuide = () => {
  const axiosSecure = useAxiosSecure();

  const { data: guides = [], isLoading, error } = useQuery({
 
    queryKey: ['guide'],
    queryFn: async () => {
      const res = await axiosSecure.get('/guides');
      return res.data;
    },
  });

  const randomGuides = guides.slice(0, 6); // only 6 guides

  if (isLoading) {
    return <div className="text-center text-xl py-10 text-primary">Loading guides...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center">Failed to load guides.</div>;
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-primary mb-10">Meet Our Tour Guides</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {randomGuides.map((guide) => (
            <div key={guide._id} className="bg-white rounded-lg shadow hover:shadow-xl transition p-4 flex flex-col">
              <img
              //change
                src={guide.photo || "/default-guide.jpg"}
                // src={guide.photoURL || "/default-guide.jpg"}

                // src={guide.image || "/default-guide.jpg"}
                alt={guide.name}
                // alt={guide.guide}
                className="w-full h-56 object-cover rounded-md"
              />

              {/* <h3 className="text-2xl font-semibold mt-4 text-primary">Name:{guide.guide}</h3> */}

              <h3 className="text-2xl font-semibold mt-4 text-primary">{guide.name}</h3>
              {/* <h3 className="text-2xl font-semibold mt-4 text-primary">{guide.tourGuideName}</h3> */}
              {/* <p className="text-gray-600"><strong>Specialty:</strong> {guide.specialty}</p> */}


              <p className="text-gray-600"><strong>packageName:</strong> {guide.packageName}</p>

              {/* <p className="text-gray-600"><strong>Experience:</strong> {guide.experience} years</p> */}
              {/* <p className="text-gray-600"><strong>Experience:</strong> {guide.experience} years</p> */}
              
                  {/* <h3>package:{guide.packageName}</h3> */}

                  <h3>Phone:{guide.phone}</h3>
              <div className="mt-4 text-right">
              

                {/* <Link to={`/guideProfile/${guide._id}`}> */}

                {/* <Link to={`/guideProfile/${guide._id}`}> */}


                <Link to={`/guideProfile/${guide._id}`}>
              
              

                {/* <Link to={`/manageProfile/:id/${guide._id}`}> */}

                {/* <Link to={`/manageProfile/${guide._id}`}> */}

                  <button className="btn btn-sm btn-primary">View Details</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetGuide;




//ad29

// import React from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { Link } from 'react-router'; // ✅ make sure it's from 'react-router-dom'
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';


// const MeetGuide = () => {
//   const axiosSecure = useAxiosSecure();

//   const { data: guides = [], isLoading, error } = useQuery({
 
//     queryKey: ['guide'],
//     queryFn: async () => {
//       const res = await axiosSecure.get('/guides');
//       return res.data;
//     },
//   });

//   const randomGuides = guides.slice(0, 6); // only 6 guides

//   if (isLoading) {
//     return <div className="text-center text-xl py-10 text-primary">Loading guides...</div>;
//   }

//   if (error) {
//     return <div className="text-red-500 text-center">Failed to load guides.</div>;
//   }

//   return (
//     <section className="py-12 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4">
//         <h2 className="text-4xl font-bold text-center text-primary mb-10">Meet Our Tour Guides</h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {randomGuides.map((guide) => (
//             <div key={guide._id} className="bg-white rounded-lg shadow hover:shadow-xl transition p-4 flex flex-col">
//               {/* <img
//               //change
//                 // src={guide.photo || "/default-guide.jpg"}
//                 // src={guide.photoURL || "/default-guide.jpg"}

//                 src={guide.image || "/default-guide.jpg"}
//                 // alt={guide.name}
//                 alt={guide.guide}
//                 className="w-full h-56 object-cover rounded-md"
//               /> */}
//               <h3 className="text-2xl font-semibold mt-4 text-primary">Name:{guide.guide}</h3>

//               {/* <h3 className="text-2xl font-semibold mt-4 text-primary">{guide.name}</h3>*/}
//               {/* <h3 className="text-2xl font-semibold mt-4 text-primary">{guide.tourGuideName}</h3> */}
//               {/* <p className="text-gray-600"><strong>Specialty:</strong> {guide.specialty}</p> */}


//               {/* <p className="text-gray-600"><strong>Specialty:</strong> {guide.guidedescription}</p> */}

//               {/* <p className="text-gray-600"><strong>Experience:</strong> {guide.experience} years</p> */}
//               {/* <p className="text-gray-600"><strong>Experience:</strong> {guide.experience} years</p> */}
              
//                   <h3>package:{guide.packageName}</h3>
//               <div className="mt-4 text-right">
              

//                 {/* <Link to={`/guideProfile/${guide._id}`}> */}

//                 <Link to={`/guideProfile/${guide._id}`}>
              
              

//                 {/* <Link to={`/manageProfile/:id/${guide._id}`}> */}

//                 {/* <Link to={`/manageProfile/${guide._id}`}> */}

//                   <button className="btn btn-sm btn-primary">View Details</button>
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MeetGuide;


//step3


// import React from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { Link } from 'react-router'; // ✅ make sure it's from 'react-router-dom'
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';


// const MeetGuide = () => {
//   const axiosSecure = useAxiosSecure();

//   const { data: guides = [], isLoading, error } = useQuery({
 
//     queryKey: ['guide'],
//     queryFn: async () => {
//       const res = await axiosSecure.get('/guides');
//       return res.data;
//     },
//   });

//   const randomGuides = guides.slice(0, 6); // only 6 guides

//   if (isLoading) {
//     return <div className="text-center text-xl py-10 text-primary">Loading guides...</div>;
//   }

//   if (error) {
//     return <div className="text-red-500 text-center">Failed to load guides.</div>;
//   }

//   return (
//     <section className="py-12 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4">
//         <h2 className="text-4xl font-bold text-center text-primary mb-10">Meet Our Tour Guides</h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {randomGuides.map((guide) => (
//             <div key={guide._id} className="bg-white rounded-lg shadow hover:shadow-xl transition p-4 flex flex-col">
//               <img
//               //change
//                 // src={guide.photo || "/default-guide.jpg"}
//                 // src={guide.photoURL || "/default-guide.jpg"}

//                 src={guide.image || "/default-guide.jpg"}
//                 alt={guide.name}
//                 className="w-full h-56 object-cover rounded-md"
//               />
//               <h3 className="text-2xl font-semibold mt-4 text-primary">{guide.name}</h3>
//               <p className="text-gray-600"><strong>Specialty:</strong> {guide.specialty}</p>
//               <p className="text-gray-600"><strong>Experience:</strong> {guide.experience} years</p>

//               <div className="mt-4 text-right">
              

//                 {/* <Link to={`/guideProfile/${guide._id}`}> */}

//                 <Link to={`/guideProfile/${guide._id}`}>
              
              

//                 {/* <Link to={`/manageProfile/:id/${guide._id}`}> */}

//                 {/* <Link to={`/manageProfile/${guide._id}`}> */}

//                   <button className="btn btn-sm btn-primary">View Details</button>
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MeetGuide;







// import React from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { Link } from 'react-router'; // ✅ make sure it's from 'react-router-dom'
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';


// const MeetGuide = () => {
//   const axiosSecure = useAxiosSecure();

//   const { data: guides = [], isLoading, error } = useQuery({
 
//     queryKey: ['guide'],
//     queryFn: async () => {
//       // const res = await axiosSecure.get('/tours');

//       const res = await axiosSecure.get('/guides');
//       // const res = await axiosSecure.get('https://server-tour.vercel.app/guides');
//       return res.data;
//     },
//   });

//   const randomGuides = guides.slice(0, 6); // only 6 guides

//   if (isLoading) {
//     return <div className="text-center text-xl py-10 text-primary">Loading guides...</div>;
//   }

//   if (error) {
//     return <div className="text-red-500 text-center">Failed to load guides.</div>;
//   }

//   return (
//     <section className="py-12 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4">
//         <h2 className="text-4xl font-bold text-center text-primary mb-10">Meet Our Tour Guides</h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {randomGuides.map((guide) => (
//             <div key={guide._id} className="bg-white rounded-lg shadow hover:shadow-xl transition p-4 flex flex-col">
//               <img
//               //change
//                 // src={guide.photo || "/default-guide.jpg"}
//                 // src={guide.photoURL || "/default-guide.jpg"}

//                 src={guide.image || "/default-guide.jpg"}
//                 alt={guide.name}
//                 className="w-full h-56 object-cover rounded-md"
//               />
//               <h3 className="text-2xl font-semibold mt-4 text-primary">{guide.name}</h3>
//               <p className="text-gray-600"><strong>Specialty:</strong> {guide.specialty}</p>
//               <p className="text-gray-600"><strong>Experience:</strong> {guide.experience} years</p>

//               <div className="mt-4 text-right">
              

//                 {/* <Link to={`/guideProfile/${guide._id}`}> */}

//                 <Link to={`/guideProfile/${guide._id}`}>
              
              

//                 {/* <Link to={`/manageProfile/:id/${guide._id}`}> */}

//                 {/* <Link to={`/manageProfile/${guide._id}`}> */}

//                   <button className="btn btn-sm btn-primary">View Details</button>
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MeetGuide;



//level1

// import React from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { Link } from 'react-router'; // ✅ make sure it's from 'react-router-dom'
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';


// const MeetGuide = () => {
//   const axiosSecure = useAxiosSecure();

//   const { data: guides = [], isLoading, error } = useQuery({
 
//     queryKey: ['guide'],
//     queryFn: async () => {
//       const res = await axiosSecure.get('/tours');
//       return res.data;
//     },
//   });

//   const randomGuides = guides.slice(0, 6); // only 6 guides

//   if (isLoading) {
//     return <div className="text-center text-xl py-10 text-primary">Loading guides...</div>;
//   }

//   if (error) {
//     return <div className="text-red-500 text-center">Failed to load guides.</div>;
//   }

//   return (
//     <section className="py-12 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4">
//         <h2 className="text-4xl font-bold text-center text-primary mb-10">Meet Our Tour Guides</h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {randomGuides.map((guide) => (
//             <div key={guide._id} className="bg-white rounded-lg shadow hover:shadow-xl transition p-4 flex flex-col">
//               <img
//               //change
//                 // src={guide.photo || "/default-guide.jpg"}
//                 // src={guide.photoURL || "/default-guide.jpg"}

//                 src={guide.image || "/default-guide.jpg"}
//                 alt={guide.name}
//                 className="w-full h-56 object-cover rounded-md"
//               />
//               <h3 className="text-2xl font-semibold mt-4 text-primary">{guide.name}</h3>
//               <p className="text-gray-600"><strong>Specialty:</strong> {guide.specialty}</p>
//               <p className="text-gray-600"><strong>Experience:</strong> {guide.experience} years</p>

//               <div className="mt-4 text-right">
              

//                 {/* <Link to={`/guideProfile/${guide._id}`}> */}

//                 <Link to={`/guideProfile/${guide._id}`}>
              
              

//                 {/* <Link to={`/manageProfile/:id/${guide._id}`}> */}

//                 {/* <Link to={`/manageProfile/${guide._id}`}> */}

//                   <button className="btn btn-sm btn-primary">View Details</button>
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MeetGuide;











//double thik
// import React from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { Link } from 'react-router'; // ✅ make sure it's from 'react-router-dom'
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';


// const MeetGuide = () => {
//   const axiosSecure = useAxiosSecure();

//   const { data: guides = [], isLoading, error } = useQuery({
//     // queryKey: ['guides'],
//     queryKey: ['guide'],
//     queryFn: async () => {
//       const res = await axiosSecure.get('/tours');
//       return res.data;
//     },
//   });

//   const randomGuides = guides.slice(0, 6); // only 6 guides

//   if (isLoading) {
//     return <div className="text-center text-xl py-10 text-primary">Loading guides...</div>;
//   }

//   if (error) {
//     return <div className="text-red-500 text-center">Failed to load guides.</div>;
//   }

//   return (
//     <section className="py-12 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4">
//         <h2 className="text-4xl font-bold text-center text-primary mb-10">Meet Our Tour Guides</h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {randomGuides.map((guide) => (
//             <div key={guide._id} className="bg-white rounded-lg shadow hover:shadow-xl transition p-4 flex flex-col">
//               <img
//               //change
//                 // src={guide.photo || "/default-guide.jpg"}
//                 src={guide.photoURL || "/default-guide.jpg"}
//                 alt={guide.name}
//                 className="w-full h-56 object-cover rounded-md"
//               />
//               <h3 className="text-2xl font-semibold mt-4 text-primary">{guide.name}</h3>
//               <p className="text-gray-600"><strong>Specialty:</strong> {guide.specialty}</p>
//               <p className="text-gray-600"><strong>Experience:</strong> {guide.experience} years</p>

//               <div className="mt-4 text-right">
              

//                 {/* <Link to={`/guideProfile/${guide._id}`}> */}

//                 <Link to={`/guideProfile/${guide._id}`}>
              
              

//                 {/* <Link to={`/manageProfile/:id/${guide._id}`}> */}

//                 {/* <Link to={`/manageProfile/${guide._id}`}> */}

//                   <button className="btn btn-sm btn-primary">View Details</button>
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MeetGuide;



// import React from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { Link } from 'react-router';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';


// const MeetGuide = () => {
//   const axiosSecure = useAxiosSecure();

//   const { data: guides = [], isLoading, error } = useQuery({
//     queryKey: ['guide'],
//     queryFn: async () => {
//       const res = await axiosSecure.get('/tours');
//       return res.data;
//     },
//   });

//   if (isLoading) {
//     return <div className="text-center text-xl py-10">Loading...</div>;
//   }

//   if (error) {
//     return <div className="text-red-500 text-center">Failed to load guides.</div>;
//   }

//   return (
//     <div className="my-10 px-4 max-w-7xl mx-auto">
//       <h2 className="text-3xl font-bold text-center mb-8 text-primary">Meet Our Tour Guides</h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {guides.map((guide) => (
//           <div key={guide._id} className="card bg-base-100 shadow-md hover:shadow-xl transition">
//             <figure className="h-56">
//               <img src={guide.photo} alt={guide.name} className="w-full h-full object-cover" />
//             </figure>
//             <div className="card-body">
//               <h2 className="card-title">{guide.name}</h2>
//               <p><strong>Specialty:</strong> {guide.specialty}</p>
//               <p><strong>Experience:</strong> {guide.experience} years</p>
//               <div className="card-actions justify-end">
//                 <Link to={`/guide/${guide._id}`}>
//                   <button className="btn btn-sm btn-outline btn-primary">View Details</button>
//                 </Link>

              

//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default MeetGuide;






// import React from 'react';

// const MeetGuide = () => {
//   return (
//     <div>
      
//     </div>
//   );
// };

// export default MeetGuide;



// import React from 'react';
// import { useLoaderData } from 'react-router';

// const  MeetGuide = () => {

//     const pakage = useLoaderData();
//     console.log(pakage);

//     const {name,experienc,speciality} = pakage;

//     return (


//         <div>
            
//           <div className="card card-side bg-red-50 shadow-sm">
//   <figure>
//     {/* <img
//       src={image}
//       alt="" /> */}
//   </figure>
//   <div className="card-body font-bold text-2xl">
//     <h2 className="card-title">Name: {name}</h2>
//     <p> Experience: {experienc}</p>
//     <p> Speciality: {speciality}</p>

    
//     <p>{}</p>
//     <div className="card-actions justify-end">
//       <button className="btn btn-primary">X</button>
//     </div>
//   </div>
// </div> 


//         </div>
//     );
// };

// export default  MeetGuide;




// //2
// // import React from 'react';
// // import { useLoaderData } from 'react-router'; // ✅ Correct import

// // const MeetGuide = () => {
// //   const guides = useLoaderData(); // an array
// //   console.log(guides);

// //   return (
// //     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
// //       {guides.map(guide => (
// //         <div key={guide._id} className="card bg-red-50 shadow-sm">
// //           <figure>
// //             <img src={guide.image} alt={guide.name} className="w-full h-52 object-cover" />
// //           </figure>
// //           <div className="card-body font-bold text-xl">
// //             <h2 className="card-title">Name: {guide.name}</h2>
// //             <p>Experience: {guide.experience}</p>
// //             <p>Speciality: {guide.speciality}</p>
// //             <div className="card-actions justify-end">
// //               <button className="btn btn-primary">View Details</button>
// //             </div>
// //           </div>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // };

// // export default MeetGuide;








// // import { useLoaderData, Link } from 'react-router';

// // const Guides = () => {
// //   const guides = useLoaderData();

// //   return (
// //     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
// //       {guides.map(guide => (
// //         <div key={guide._id} className="card bg-base-100 shadow-xl">
// //           <figure>
// //             <img src={guide.image} alt={guide.name} className="h-52 w-full object-cover" />
// //           </figure>
// //           <div className="card-body">
// //             <h2 className="card-title">{guide.name}</h2>
// //             <p><strong>Experience:</strong> {guide.experience}</p>
// //             <p><strong>Specialty:</strong> {guide.specialty}</p>
// //             <p><strong>Languages:</strong> {guide.language.join(', ')}</p>
// //             <div className="card-actions justify-end">
// //               <Link to={`/guide/${guide._id}`} className="btn btn-primary">
// //                 View Details
// //               </Link>
// //             </div>
// //           </div>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // };

// // export default Guides;
