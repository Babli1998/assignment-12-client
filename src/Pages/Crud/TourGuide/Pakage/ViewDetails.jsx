







import React from 'react';
import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import Loading from '../../../../routes/Loading';



const ViewDetails = () => {

  const { id } = useParams();
  // const {user} = useAuth()


  const axiosSecure = useAxiosSecure();

  const { data: pkg, isLoading, error } = useQuery({
  
 
    queryKey: ['viewDetails', id],

   
    queryFn: async () => {
    ;

      const res = await axiosSecure.get(`/pakages/${id}`);

      // const res = await axiosSecure.get(`/pakages?email?${id}`);

      // const res = await axiosSecure.get(`/tours?email=${user?.email}`);
      // const res = await axiosSecure.get(`/pakages?email=${user?.email}`);
      
     
      return res.data;
    },
  });
  

  if (isLoading) return <div className="text-center py-10"><Loading></Loading></div>;
  if (error) return <div className="text-center py-10 text-red-500">Failed to load package details.</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">

 

      <img src={pkg.photo} alt={pkg.TripTitle} className="w-full h-64 object-cover rounded-lg mb-6" />
        {/* <img src={pkg.image} alt={pkg.title} className="h-52 w-full object-cover" /> */}

 
             <h2 className="card-title"><strong>TripTitle:</strong>{pkg.TripTitle}</h2>

              <h2 className="card-title"><strong>TourType:</strong>{pkg.TourType}</h2>

                <p><strong>Price:</strong> ৳{pkg.Price}</p>

                <p><strong>packageName:</strong> {pkg.packageName
}</p>
            


      {/* <p className="mt-4">{pkg.description || 'No description available.'}</p> */}
      {/* Add more fields as needed */}
    </div>
  );
};

export default ViewDetails;






//ad29

// import React from 'react';
// import { useParams } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import Loading from '../../../../routes/Loading';
// // import useAuth from '../../../../hooks/useAuth';


// const ViewDetails = () => {

//   const { id } = useParams();
//   // const {user} = useAuth()


//   const axiosSecure = useAxiosSecure();

//   const { data: pkg, isLoading, error } = useQuery({
  
//     // queryKey: ['pakage', id],
//     queryKey: ['viewDetails', id],

   
//     queryFn: async () => {
//       // const res = await axiosSecure.get(`/tours/${id}`);
//       // const res = await axiosSecure.get(`/viewDetails/${id}`);

//       const res = await axiosSecure.get(`/pakages/${id}`);

//       // const res = await axiosSecure.get(`/pakages?email?${id}`);

//       // const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//       // const res = await axiosSecure.get(`/pakages?email=${user?.email}`);
      
     
//       return res.data;
//     },
//   });
  

//   if (isLoading) return <div className="text-center py-10"><Loading></Loading></div>;
//   if (error) return <div className="text-center py-10 text-red-500">Failed to load package details.</div>;

//   return (
//     <div className="max-w-4xl mx-auto p-6">

 

//       <img src={pkg.photo} alt={pkg.TripTitle} className="w-full h-64 object-cover rounded-lg mb-6" />
//         {/* <img src={pkg.image} alt={pkg.title} className="h-52 w-full object-cover" /> */}

 
//              <h2 className="card-title"><strong>TripTitle:</strong>{pkg.TripTitle}</h2>

//               <h2 className="card-title"><strong>TourType:</strong>{pkg.TourType}</h2>

//                 <p><strong>Price:</strong> ৳{pkg.Price}</p>

//                 <p><strong>packageName:</strong> ৳{pkg.packageName
// }</p>
            


//       {/* <p className="mt-4">{pkg.description || 'No description available.'}</p> */}
//       {/* Add more fields as needed */}
//     </div>
//   );
// };

// export default ViewDetails;



//chat

// import React from 'react';
// import { useParams } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import Loading from '../../../../routes/Loading';

// const ViewDetails = () => {
//   const { id } = useParams();
//   const axiosSecure = useAxiosSecure();

//   const { data: pkg, isLoading, error } = useQuery({
//     queryKey: ['viewDetails', id],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/pakages/${id}`);
//       return res.data;
//     },
//   });

//   if (isLoading) return <div className="text-center py-10"><Loading /></div>;
//   if (error) return <div className="text-center py-10 text-red-500">Failed to load package details.</div>;

//   return (
//     <div className="max-w-4xl mx-auto p-6">
//       <img src={pkg.image} alt={pkg.tripTitle} className="w-full h-64 object-cover rounded-lg mb-6" />
//       <h2 className="card-title"><strong>Trip Title:</strong> {pkg.tripTitle}</h2>
//       <h2 className="card-title"><strong>Tour Type:</strong> {pkg.tourType}</h2>
//       <p><strong>Price:</strong> ৳{pkg.tourPrice}</p>
//     </div>
//   );
// };

// export default ViewDetails;



// import React from 'react';
// import { useParams } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import Loading from '../../../../routes/Loading';
// import useAuth from '../../../../hooks/useAuth';


// const ViewDetails = () => {

//   const { id } = useParams();
//   // const {user} = useAuth()


//   const axiosSecure = useAxiosSecure();

//   const { data: pkg, isLoading, error } = useQuery({
  
//     // queryKey: ['pakage', id],
//     queryKey: ['viewDetails', id],
//     queryFn: async () => {
//       // const res = await axiosSecure.get(`/tours/${id}`);
//       // const res = await axiosSecure.get(`/viewDetails/${id}`);

//       const res = await axiosSecure.get(`/pakages?email=${id}`);

//       // const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//       // const res = await axiosSecure.get(`/pakages?email=${user?.email}`);
      
     
//       return res.data;
//     },
//   });
  

//   if (isLoading) return <div className="text-center py-10"><Loading></Loading></div>;
//   if (error) return <div className="text-center py-10 text-red-500">Failed to load package details.</div>;

//   return (
//     <div className="max-w-4xl mx-auto p-6">

 

//       <img src={pkg.image} alt={pkg.title} className="w-full h-64 object-cover rounded-lg mb-6" />
//         {/* <img src={pkg.image} alt={pkg.title} className="h-52 w-full object-cover" /> */}

 
//              <h2 className="card-title"><strong>TripTitle:</strong>{pkg.tripTitle}</h2>

//               <h2 className="card-title"><strong>TourType:</strong>{pkg.tourType}</h2>

//                 <p><strong>Price:</strong> ৳{pkg.tourPrice}</p>
            


//       {/* <p className="mt-4">{pkg.description || 'No description available.'}</p> */}
//       {/* Add more fields as needed */}
//     </div>
//   );
// };

// export default ViewDetails;















//level1

// import React from 'react';
// import { useParams } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import Loading from '../../../../routes/Loading';


// const ViewDetails = () => {
//   const { id } = useParams();


//   const axiosSecure = useAxiosSecure();

//   const { data: pkg, isLoading, error } = useQuery({
//     // queryKey: ['pakage', id],
//     queryKey: ['viewDetails', id],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/tours/${id}`);

//       // const res = await axiosSecure.get(`/tours?email=${id}`);
//       //  const res = await axiosSecure.get(`/pakages/${id}`);     
     
//       return res.data;
//     },
//   });

//   if (isLoading) return <div className="text-center py-10"><Loading></Loading></div>;
//   if (error) return <div className="text-center py-10 text-red-500">Failed to load package details.</div>;

//   return (
//     <div className="max-w-4xl mx-auto p-6">
//       <h1 className="text-4xl font-bold mb-6">{pkg.title}</h1>
//       <img src={pkg.image} alt={pkg.title} className="w-full h-64 object-cover rounded-lg mb-6" />
//       <p><strong>Type:</strong> {pkg.type}</p>
//       <p><strong>Price:</strong> ৳{pkg.price}</p>
//       <p className="mt-4">{pkg.description || 'No description available.'}</p>
//       {/* Add more fields as needed */}
//     </div>
//   );
// };

// export default ViewDetails;




//thik double

// import React from 'react';
// import { useParams } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';


// const ViewDetails = () => {
//   const { id } = useParams();
//   const axiosSecure = useAxiosSecure();

//   const { data: pkg, isLoading, error } = useQuery({
//     // queryKey: ['pakage', id],
//     queryKey: ['viewDetails', id],
//     queryFn: async () => {
//       // const res = await axiosSecure.get(`/pakages/${id}`);
//       const res = await axiosSecure.get(`/tours/${id}`);
//       return res.data;
//     },
//   });

//   if (isLoading) return <div className="text-center py-10">Loading...</div>;
//   if (error) return <div className="text-center py-10 text-red-500">Failed to load package details.</div>;

//   return (
//     <div className="max-w-4xl mx-auto p-6">
//       <h1 className="text-4xl font-bold mb-6">{pkg.title}</h1>
//       <img src={pkg.image} alt={pkg.title} className="w-full h-64 object-cover rounded-lg mb-6" />
//       <p><strong>Type:</strong> {pkg.type}</p>
//       <p><strong>Price:</strong> ৳{pkg.price}</p>
//       <p className="mt-4">{pkg.description || 'No description available.'}</p>
//       {/* Add more fields as needed */}
//     </div>
//   );
// };

// export default ViewDetails;








