









import { useQuery } from '@tanstack/react-query';

import { Link } from 'react-router';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import useAuth from '../../../../hooks/useAuth';
import Loading from '../../../../routes/Loading';

const AllTrips = () => {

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
      <h2 className="text-3xl font-bold text-center mb-8">🌏 All Trips</h2>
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

export default AllTrips;







// import { useQuery } from '@tanstack/react-query';

// import { Link } from 'react-router';
// import useAuth from '../../../../hooks/useAuth';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import Loading from '../../../../routes/Loading';

// const AllTrips = () => {

//   //next add
//   const {user} = useAuth()

//   //next add end
//   const axiosSecure = useAxiosSecure();

//   const { data: packages = [], isLoading } = useQuery({
//     queryKey: ['pakage'],
//     queryFn: async () => {
//       // const res = await axiosSecure.get('/tours');
//         // const res = await axiosSecure.get(`/tours?email=${user?.email}`);


//     //   const res = await axiosSecure.get(`/pakages`);

//     //   const res = await axiosSecure.get(`/all-trips`);
//       const res = await axiosSecure.get(`/all-trips?email=${user?.email}`);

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

// export default AllTrips;
