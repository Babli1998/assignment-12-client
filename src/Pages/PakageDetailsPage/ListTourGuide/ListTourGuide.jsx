




import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router'; 
import useAxiosSecure from '../../../hooks/useAxiosSecure';



const ListTourGuide = () => {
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

export default ListTourGuide ;





// import { Link } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import useAuth from '../../../hooks/useAuth';


// const ListTourGuide = () => {
//   const axiosSecure = useAxiosSecure();
//   const { user } = useAuth(); // Logged-in user

//   // React Query to fetch tour guides
//   const { data: guides = [], isLoading, isError, error } = useQuery({
//     queryKey: ['tourGuides', user?.email], // queryKey helps caching and refetching
//     queryFn: async () => {
//       // const response = await axiosSecure.get('/tours');

//       const response = await axiosSecure.get('/guides');
//       return response.data;
//     },
//     enabled: !!user, // Only fetch when user is available
//   });

//   if (isLoading) {
//     return <p className="text-center mt-10">Loading tour guides...</p>;
//   }

//   if (isError) {
//     return (
//       <p className="text-center text-red-500 mt-10">
//         Failed to load tour guides: {error.message}
//       </p>
//     );
//   }

//   if (!Array.isArray(guides) || guides.length === 0) {
//     return <p className="text-center text-gray-500">No tour guides available.</p>;
//   }

//   return (
//     <section className="my-10 px-4">
//       <h2 className="text-2xl font-bold mb-6 text-center">
//         Meet Our Tour Guides
//       </h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {guides.map((guide) => (
//           <Link
//             // to={`/manageProfile/${guide._id}`}
            
//             to={`/tourGuideProfile/${guide._id}`}
//             key={guide._id}
//             className="border p-4 rounded-lg hover:shadow-md transition"
//           >
//             <img
//               src={guide.image || '/default-guide.jpg'}
//               alt={guide.name}
//               className="w-full h-48 object-cover rounded"
//             />
//             <h3 className="text-xl font-semibold mt-3">{guide.name}</h3>
//             <h3 className="text-2xl font-semibold mt-4 text-primary">{guide.tourGuideName}</h3>

//               {/* <p className="text-gray-600"><strong>Specialty:</strong> {guide.specialty}</p> */}
//               <p className="text-gray-600"><strong>Specialty:</strong> {guide.guidedescription}</p>

//             <p className="text-sm text-gray-600">
//               {guide.experience} years experience
//             </p>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ListTourGuide;


//level1

// import { Link } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import useAuth from '../../../hooks/useAuth';


// const ListTourGuide = () => {
//   const axiosSecure = useAxiosSecure();
//   const { user } = useAuth(); // Logged-in user

//   // React Query to fetch tour guides
//   const { data: guides = [], isLoading, isError, error } = useQuery({
//     queryKey: ['tourGuides', user?.email], // queryKey helps caching and refetching
//     queryFn: async () => {
//       const response = await axiosSecure.get('/tours');
//       return response.data;
//     },
//     enabled: !!user, // Only fetch when user is available
//   });

//   if (isLoading) {
//     return <p className="text-center mt-10">Loading tour guides...</p>;
//   }

//   if (isError) {
//     return (
//       <p className="text-center text-red-500 mt-10">
//         Failed to load tour guides: {error.message}
//       </p>
//     );
//   }

//   if (!Array.isArray(guides) || guides.length === 0) {
//     return <p className="text-center text-gray-500">No tour guides available.</p>;
//   }

//   return (
//     <section className="my-10 px-4">
//       <h2 className="text-2xl font-bold mb-6 text-center">
//         Meet Our Tour Guides
//       </h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {guides.map((guide) => (
//           <Link
//             to={`/manageProfile/${guide._id}`}
//             key={guide._id}
//             className="border p-4 rounded-lg hover:shadow-md transition"
//           >
//             <img
//               src={guide.image || '/default-guide.jpg'}
//               alt={guide.name}
//               className="w-full h-48 object-cover rounded"
//             />
//             <h3 className="text-xl font-semibold mt-3">{guide.name}</h3>
//             <p className="text-sm text-gray-600">
//               {guide.experience} years experience
//             </p>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ListTourGuide;



//thik

// import { useEffect, useState } from 'react';
// import { Link } from 'react-router';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const ListTourGuide = () => {
//   const [guides, setGuides] = useState([]);
//   const [loading, setLoading] = useState(true);
 
//   const axiosSecure = useAxiosSecure()

//   useEffect(() => {
//     const fetchGuides = async () => {
//       try {
//         const res = await axiosSecure.get("https://server-tour.vercel.app/tours"); // Replace with your backend URL
//         // const data = await res.json();
//         const data = await res.data;
//         setGuides(data);
//       } catch (error) {
//         console.error("Failed to fetch tour guides:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchGuides();
//   }, []);

//   if (loading) {
//     return <p className="text-center mt-10">Loading tour guides...</p>;
//   }

//   if (!Array.isArray(guides) || guides.length === 0) {
//     return <p className="text-center text-gray-500">No tour guides available.</p>;
//   }

//   return (
//     <section className="my-10 px-4">
//       <h2 className="text-2xl font-bold mb-6 text-center">Meet Our Tour Guides</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {guides.map((guide) => (
//           <Link

//           //change
//             // to={`/guide/${guide.id}`}
//             // to={`/tourGuideProfile/${guide.id}`}
            
//             to={`/manageProfile/${guide._id}`}
//             key={guide.id}
//             className="border p-4 rounded-lg hover:shadow-md transition"
//           >
//             <img
//               src={guide.image || '/default-guide.jpg'}
//               alt={guide.name}
//               className="w-full h-48 object-cover rounded"
//             />
//             <h3 className="text-xl font-semibold mt-3">{guide.name}</h3>
//             <p className="text-sm text-gray-600">{guide.experience} years experience</p>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ListTourGuide;





//double

// import { useEffect, useState } from 'react';
// import { Link } from 'react-router';

// const ListTourGuide = () => {
//   const [guides, setGuides] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchGuides = async () => {
//       try {
//         const res = await fetch("https://server-tour.vercel.app/tours"); // Replace with your backend URL
//         const data = await res.json();
//         setGuides(data);
//       } catch (error) {
//         console.error("Failed to fetch tour guides:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchGuides();
//   }, []);

//   if (loading) {
//     return <p className="text-center mt-10">Loading tour guides...</p>;
//   }

//   if (!Array.isArray(guides) || guides.length === 0) {
//     return <p className="text-center text-gray-500">No tour guides available.</p>;
//   }

//   return (
//     <section className="my-10 px-4">
//       <h2 className="text-2xl font-bold mb-6 text-center">Meet Our Tour Guides</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {guides.map((guide) => (
//           <Link

//           //change
//             // to={`/guide/${guide.id}`}
//             // to={`/tourGuideProfile/${guide.id}`}
            
//             to={`/manageProfile/${guide._id}`}
//             key={guide.id}
//             className="border p-4 rounded-lg hover:shadow-md transition"
//           >
//             <img
//               src={guide.image || '/default-guide.jpg'}
//               alt={guide.name}
//               className="w-full h-48 object-cover rounded"
//             />
//             <h3 className="text-xl font-semibold mt-3">{guide.name}</h3>
//             <p className="text-sm text-gray-600">{guide.experience} years experience</p>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ListTourGuide;



