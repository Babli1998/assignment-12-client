

import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';


const GuideProfile = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();

  const { data: guide, isLoading, error } = useQuery({
    queryKey: ['guide', id],
    queryFn: async () => {
      // const res = await axiosSecure.get(`/tours/${id}`);

      const res = await axiosSecure.get(`/guides/${id}`);
      return res.data;
    },
  });

  if (isLoading) return <p className="text-center py-10">Loading profile...</p>;
  if (error) return <p className="text-red-500 text-center">Failed to load guide profile.</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <img
          // src={guide.photo || "/default-guide.jpg"}

          // src={guide.image || "/default-guide.jpg"}

          src={guide.photo}

          alt={guide.name}

          // alt={guide.guide}
          
          className="w-full h-72 object-cover"
        />
        <div className="p-6">
          {/* <h2 className="text-3xl font-bold text-primary mb-4">{guide.guide}</h2> */}
              {/* <h3>package:{guide.packageName}</h3> */}


          <h2 className="text-3xl font-bold text-primary mb-4">{guide.name}</h2>
              <h3>package:{guide.packageName}</h3>
              <h3>package:{guide.phone}</h3>
              <h3>Speciality:{guide.bio}</h3>


          {/* <p className="text-lg text-gray-700 mb-2"><strong>Specialty:</strong> {guide.specialty}</p>
          <p className="text-lg text-gray-700 mb-2"><strong>Experience:</strong> {guide.experience} years</p>
          <p className="text-gray-600 mt-4">{guide.description || "No description available for this guide."}</p> */}

        </div>
      </div>
    </div>
  );
};

export default GuideProfile;




//ad29

// import { useParams } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';


// const GuideProfile = () => {
//   const { id } = useParams();
//   const axiosSecure = useAxiosSecure();

//   const { data: guide, isLoading, error } = useQuery({
//     queryKey: ['guide', id],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/tours/${id}`);
//       return res.data;
//     },
//   });

//   if (isLoading) return <p className="text-center py-10">Loading profile...</p>;
//   if (error) return <p className="text-red-500 text-center">Failed to load guide profile.</p>;

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-12">
//       <div className="bg-white shadow-lg rounded-lg overflow-hidden">
//         {/* <img
//           // src={guide.photo || "/default-guide.jpg"}

//           src={guide.image || "/default-guide.jpg"}

//           // alt={guide.name}

//           alt={guide.guide}
          
//           className="w-full h-72 object-cover"
//         /> */}
//         <div className="p-6">
//           <h2 className="text-3xl font-bold text-primary mb-4">{guide.guidein}</h2>
//               <h3>package:{guide.packageName}</h3>


//           {/* <p className="text-lg text-gray-700 mb-2"><strong>Specialty:</strong> {guide.specialty}</p>
//           <p className="text-lg text-gray-700 mb-2"><strong>Experience:</strong> {guide.experience} years</p>
//           <p className="text-gray-600 mt-4">{guide.description || "No description available for this guide."}</p> */}

//         </div>
//       </div>
//     </div>
//   );
// };

// export default GuideProfile;


//level1

// import { useParams } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';


// const GuideProfile = () => {
//   const { id } = useParams();
//   const axiosSecure = useAxiosSecure();

//   const { data: guide, isLoading, error } = useQuery({
//     queryKey: ['guide', id],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/tours/${id}`);
//       return res.data;
//     },
//   });

//   if (isLoading) return <p className="text-center py-10">Loading profile...</p>;
//   if (error) return <p className="text-red-500 text-center">Failed to load guide profile.</p>;

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-12">
//       <div className="bg-white shadow-lg rounded-lg overflow-hidden">
//         <img
//           // src={guide.photo || "/default-guide.jpg"}

//           src={guide.image || "/default-guide.jpg"}

//           alt={guide.name}
          
//           className="w-full h-72 object-cover"
//         />
//         <div className="p-6">
//           <h2 className="text-3xl font-bold text-primary mb-4">{guide.name}</h2>
//           <p className="text-lg text-gray-700 mb-2"><strong>Specialty:</strong> {guide.specialty}</p>
//           <p className="text-lg text-gray-700 mb-2"><strong>Experience:</strong> {guide.experience} years</p>
//           <p className="text-gray-600 mt-4">{guide.description || "No description available for this guide."}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GuideProfile;


//thik double

// import { useParams } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';


// const GuideProfile = () => {
//   const { id } = useParams();
//   const axiosSecure = useAxiosSecure();

//   const { data: guide, isLoading, error } = useQuery({
//     queryKey: ['guide', id],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/tours/${id}`);
//       return res.data;
//     },
//   });

//   if (isLoading) return <p className="text-center py-10">Loading profile...</p>;
//   if (error) return <p className="text-red-500 text-center">Failed to load guide profile.</p>;

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-12">
//       <div className="bg-white shadow-lg rounded-lg overflow-hidden">
//         <img
//           src={guide.photo || "/default-guide.jpg"}
//           alt={guide.name}
//           className="w-full h-72 object-cover"
//         />
//         <div className="p-6">
//           <h2 className="text-3xl font-bold text-primary mb-4">{guide.name}</h2>
//           <p className="text-lg text-gray-700 mb-2"><strong>Specialty:</strong> {guide.specialty}</p>
//           <p className="text-lg text-gray-700 mb-2"><strong>Experience:</strong> {guide.experience} years</p>
//           <p className="text-gray-600 mt-4">{guide.description || "No description available for this guide."}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GuideProfile;




// // GuideProfile.jsx
// import { useParams } from 'react-router';
// import { useEffect, useState } from 'react';

// const GuideProfile  = () => {
//   const { id } = useParams();
//   const [guide, setGuide] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchGuide = async () => {
//       try {
//         const res = await fetch(`https://server-tour.vercel.app/tours/${id}`);
//         const data = await res.json();
//         setGuide(data);
//       } catch (error) {
//         console.error("Error fetching guide:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchGuide();
//   }, [id]);

//   if (loading) return <p className="text-center mt-10">Loading profile...</p>;

//   if (!guide) return <p className="text-center text-red-500 mt-10">Guide not found.</p>;

//   return (
//     <div className="max-w-4xl mx-auto my-10 p-4 border rounded-lg shadow">
//       <img
//         src={guide.image || '/default-guide.jpg'}
//         alt={guide.name}
//         className="w-full h-80 object-cover rounded-lg"
//       />
//       <h1 className="text-3xl font-bold mt-4">{guide.name}</h1>
//       <p className="text-gray-600 mt-2">Experience: {guide.experience} years</p>
//       <p className="mt-4">{guide.bio || "No bio available."}</p>
//     </div>
//   );
// };

// export default GuideProfile ;





// import React from 'react';

// const GuideProfile = () => {
//     return (
//         <div>
            
//         </div>
//     );
// };

// export default GuideProfile;