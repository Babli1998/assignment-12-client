






import React from 'react';
import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import Loading from '../../../../routes/Loading';


const TouristStoryDetails = () => {
  const { id } = useParams();


  const axiosSecure = useAxiosSecure();

  const { data: pkg, isLoading, error } = useQuery({
   
    queryKey: ['story', id],
    queryFn: async () => {
   

  const res = await axiosSecure.get(`/story?email=${id}`);

      // const res = await axiosSecure.get(`/story/${id}`);
      // const res = await axiosSecure.get(`/tours?email=${id}`);
     
     
      return res.data;
    },
  });

  if (isLoading) return <div className="text-center py-10"><Loading></Loading></div>;
  if (error) return <div className="text-center py-10 text-red-500">Failed to load package details.</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6">{pkg.title}</h1>
      <img src={pkg.touristImage} alt={pkg.title} className="w-full h-64 object-cover rounded-lg mb-6" />
      <p><strong>By:</strong> {pkg.touristName}</p>
    
      {/* <p className="mt-4">{pkg.description || 'No description available.'}</p> */}
      {/* Add more fields as needed */}
    </div>
  );
};

export default TouristStoryDetails;



// TouristStoryDetails.jsx
// import React from 'react';
// import { useParams } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import Loading from '../../../../routes/Loading';


// const TouristStoryDetails = () => {
//   const { id } = useParams(); // URL থেকে story id নিচ্ছে
//   const axiosSecure = useAxiosSecure();

//   // React Query দিয়ে Data fetch
//   const { data: story, isLoading, error } = useQuery({
//     queryKey: ['touristStory', id],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/tours/${id}`); // Updated route: /tours/:id
//       return res.data;
//     },
//   });

//   // Loading বা error হ্যান্ডলিং
//   if (isLoading) {
//     return <div className="text-center py-10"><Loading /></div>;
//   }

//   if (error) {
//     return <div className="text-center py-10 text-red-500">Failed to load story details.</div>;
//   }

//   // UI Rendering
//   return (
//     <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-6">
//       <h1 className="text-4xl font-bold text-center mb-6">{story.title}</h1>

//       <img
//         src={story.touristImage || 'https://via.placeholder.com/600x400'}
//         alt={story.title}
//         className="w-full h-64 object-cover rounded-lg mb-6"
//       />

//       <p className="text-lg mb-2"><strong>By:</strong> {story.touristName || 'Unknown'}</p>

//       <p className="mt-4 text-gray-700 whitespace-pre-line">
//         {story.description || 'No description available.'}
//       </p>

//       {/* Add more fields if needed */}
//     </div>
//   );
// };

// export default TouristStoryDetails;
