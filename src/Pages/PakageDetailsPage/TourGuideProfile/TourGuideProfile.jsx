


// //// 2nd add mine chat

// //tik tobe useaxios secure holo tours er


import { useQuery } from '@tanstack/react-query';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import Loading from '../../../routes/Loading';



export default function TourGuideProfile() {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  // Fetch tour guide info by email
  const { data: guide = {}, isLoading } = useQuery({
    queryKey: ['tourGuideProfile', user?.email],


    queryFn: async () => {
      // const res = await axiosSecure.get(`/tour-guides/${user?.email}`);
     const res = await axiosSecure.get(`/guides/${user?.email}`);

    //  const res = await axiosSecure.get(`/tourGuideProfile/${user?.email}`);
     //  const res = await axiosSecure.get(`/guides?email=${user?.email}`);
    

      return res.data;
    },
    // enabled: !!user?.email, // wait until user is loaded
  });

  if (isLoading) return <div className="text-center py-10"><Loading></Loading></div>;

  return (

    <div>
     <h1 className='text-orange-600 text-5xl'>Tour Guide Profile Page</h1>

    <div className="max-w-5xl mx-auto p-6">
      {/* Guide Info Section */}
      <div className="flex flex-col md:flex-row gap-6 items-start bg-base-100 shadow-xl rounded-lg p-6 mb-10">
        <img
          // src={guide.photo}
          src={guide.image}
          alt={guide.name}
          className="w-40 h-40 rounded-full object-cover border-4 border-primary"
        />

        
        <div>
          <h2 className="text-3xl font-bold mb-2">{guide.name}</h2>
          <h2 className="text-3xl font-bold mb-2">{guide.guide}</h2>
          <p className="mb-3 text-gray-600">{guide.bio}</p>
          <p><strong>Languages:</strong> {guide.languages?.join(', ')}</p>
          <p><strong>Contact:</strong> {guide.contact}</p>
          <p><strong>Rating:</strong> ⭐ {guide.rating} ({guide.reviewsCount} reviews)</p>


        </div>
      </div>

      {/* Guide Stories */}
      <h3 className="text-2xl font-bold mb-4 bg-amber-200">Stories by {guide.name}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {guide.stories?.map((story) => (
          <Card key={story.id} className="bg-base-200 shadow-md">
            <figure><img src={story.image} alt={story.title} className="w-full h-48 object-cover" /></figure>
            <CardBody>
              <CardTitle>{story.title}</CardTitle>
              <p className="text-sm text-gray-600">{story.description}</p>
              <CardActions className="justify-end mt-2">
                <button className="btn btn-sm btn-outline btn-primary">Read More</button>
              </CardActions>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
     </div>
  );
}






















// import { useQuery } from '@tanstack/react-query';
// // import { Card, CardBody, CardTitle, CardActions } from 'react-daisyui';

// export default function TourGuideProfile({ email }) {
//   const { data: guide = {}, isLoading } = useQuery({
//     queryKey: ['tourGuideProfile', email],
//     queryFn: async () => {
//       const res = await fetch(`https://server-tour.vercel.app/guides?${email}`);
//       if (!res.ok) throw new Error('Failed to fetch tour guide info');
//       return res.json();
//     },
//     enabled: !!email, // wait until email is available
//   });

//   if (isLoading) return <div className="text-center py-10">Loading profile...</div>;

//   return (
//     <div className="max-w-5xl mx-auto p-6">
//       {/* Guide Info */}
//       <div className="flex flex-col md:flex-row gap-6 items-start bg-base-100 shadow-xl rounded-lg p-6 mb-10">
//         <img
//           src={guide.photo}
//           alt={guide.name}
//           className="w-40 h-40 rounded-full object-cover border-4 border-primary"
//         />
//         <div>
//           <h2 className="text-3xl font-bold mb-2">{guide.name}</h2>
//           <p className="mb-3 text-gray-600">{guide.bio}</p>
//           <p><strong>Languages:</strong> {guide.languages?.join(', ')}</p>
//           <p><strong>Contact:</strong> {guide.contact}</p>
//           <p><strong>Rating:</strong> ⭐ {guide.rating} ({guide.reviewsCount} reviews)</p>
//         </div>
//       </div>

//       {/* Stories */}
//       <h3 className="text-2xl font-bold mb-4">Stories by {guide.name}</h3>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {guide.stories?.map((story) => (
//           <Card key={story.id} className="bg-base-200 shadow-md">
//             <figure>
//               <img src={story.image} alt={story.title} className="w-full h-48 object-cover" />
//             </figure>
//             <CardBody>
//               <CardTitle>{story.title}</CardTitle>
//               <p className="text-sm text-gray-600">{story.description}</p>
//               <CardActions className="justify-end mt-2">
//                 <button className="btn btn-sm btn-outline btn-primary">Read More</button>
//               </CardActions>
//             </CardBody>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }

//thik

// import { useParams } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const TourGuideProfile = () => {
//   const { id } = useParams();
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();

//   const { data: guide, isLoading, error } = useQuery({
//     queryKey: ['guide', id],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/tours/${id}`);

//       // const res = await axiosSecure.get(`/tours?email=${user?.id}`);
//       return res.data;
//     },
//     // enabled: !!id,  // Only run if ID is available
//   });

//   if (isLoading) {
//     return <p className="text-center text-lg py-10">Loading guide profile...</p>;
//   }

//   if (error) {
//     return <p className="text-center text-red-500 py-10">Error loading guide profile.</p>;
//   }

//   return (
//     <div className="max-w-3xl mx-auto px-4 py-10">
//       <img
//         // src={guide.photoURL || '/default-guide.jpg'}

//         src={guide.image || '/default-guide.jpg'}
        
//         alt={guide.name}

//         className="w-full h-64 object-cover rounded-lg mb-6"
//       />
//       <h2 className="text-3xl font-bold mb-2">{guide.name}</h2>
//       <p className="text-lg mb-4">{guide.bio}</p>
//       <p className="mb-2"><strong>Experience:</strong> {guide.experience} years</p>
//       <p><strong>Email:</strong> {guide.email}</p>
//     </div>
//   );
// };

// export default TourGuideProfile;



//level1

// import { useParams } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const TourGuideProfile = () => {
//   const { id } = useParams();
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();

//   const { data: guide, isLoading, error } = useQuery({
//     queryKey: ['guide', id],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/tours/${id}`);

//       // const res = await axiosSecure.get(`/tours?email=${user?.id}`);
//       return res.data;
//     },
//     // enabled: !!id,  // Only run if ID is available
//   });

//   if (isLoading) {
//     return <p className="text-center text-lg py-10">Loading guide profile...</p>;
//   }

//   if (error) {
//     return <p className="text-center text-red-500 py-10">Error loading guide profile.</p>;
//   }

//   return (
//     <div className="max-w-3xl mx-auto px-4 py-10">
//       <img
//         // src={guide.photoURL || '/default-guide.jpg'}

//         src={guide.image || '/default-guide.jpg'}
        
//         alt={guide.name}

//         className="w-full h-64 object-cover rounded-lg mb-6"
//       />
//       <h2 className="text-3xl font-bold mb-2">{guide.name}</h2>
//       <p className="text-lg mb-4">{guide.bio}</p>
//       <p className="mb-2"><strong>Experience:</strong> {guide.experience} years</p>
//       <p><strong>Email:</strong> {guide.email}</p>
//     </div>
//   );
// };

// export default TourGuideProfile;



//thik

// import { useParams } from 'react-router';
// import { useEffect, useState } from 'react';

// const TourGuideProfile= () => {

//   const { id } = useParams();
//   const [guide, setGuide] = useState(null);

//   useEffect(() => {
//     const fetchGuide = async () => {
//       try {
//         const res = await fetch(`https://server-tour.vercel.app/tours/${id}`);
//         const data = await res.json();
//         setGuide(data);
//       } catch (err) {
//         console.error("Error fetching guide profile:", err);
//       }
//     };
//     fetchGuide();
//   }, [id]);

//   if (!guide) return <p className="text-center">Loading guide profile...</p>;

//   return (
//     <div className="max-w-3xl mx-auto px-4 py-10">
//       <img
//       //change
//         // src={guide.image || '/default-guide.jpg'}

//         src={guide.photoURL || '/default-guide.jpg'}

//         alt={guide.name}
//         className="w-full h-64 object-cover rounded-lg mb-6"
//       />
//       <h2 className="text-3xl font-bold mb-2">{guide.name}</h2>
//       <p className="text-lg mb-4">{guide.bio}</p>
//       <p><strong>Experience:</strong> {guide.experience} years</p>
//       <p><strong>Email:</strong> {guide.email}</p>
//     </div>
//   );
// };

// export default TourGuideProfile;



//double

// import { useParams } from 'react-router';
// import { useEffect, useState } from 'react';

// const TourGuideProfile= () => {
//   const { id } = useParams();
//   const [guide, setGuide] = useState(null);

//   useEffect(() => {
//     const fetchGuide = async () => {
//       try {
//         const res = await fetch(`https://server-tour.vercel.app/tours/${id}`);
//         const data = await res.json();
//         setGuide(data);
//       } catch (err) {
//         console.error("Error fetching guide profile:", err);
//       }
//     };
//     fetchGuide();
//   }, [id]);

//   if (!guide) return <p className="text-center">Loading guide profile...</p>;

//   return (
//     <div className="max-w-3xl mx-auto px-4 py-10">
//       <img
//       //change
//         // src={guide.image || '/default-guide.jpg'}
//         src={guide.photoURL || '/default-guide.jpg'}
//         alt={guide.name}
//         className="w-full h-64 object-cover rounded-lg mb-6"
//       />
//       <h2 className="text-3xl font-bold mb-2">{guide.name}</h2>
//       <p className="text-lg mb-4">{guide.bio}</p>
//       <p><strong>Experience:</strong> {guide.experience} years</p>
//       <p><strong>Email:</strong> {guide.email}</p>
//     </div>
//   );
// };

// export default TourGuideProfile;



