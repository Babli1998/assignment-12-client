import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router"; 
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import useAuth from "../../../../hooks/useAuth";

const ManageStoryTourist = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const { data: tours = [], refetch } = useQuery({
    queryKey: ['manage-storytourist', user?.email],
    queryFn: async () => {
      // const res = await axiosSecure.get(`/tours?email=${user?.email}`);

      const res = await axiosSecure.get(`/managestory-tourist?email=${user?.email}`);
      return res.data;
    }
  });

  const handleDelete = async (id) => {
    if (confirm("Delete this story?")) {
      await axiosSecure.delete(`/tours/${id}`);
      refetch();
    }
  };

  return (

     
    <div>
       
       <h1 className="text-5xl text-cyan-400">ManageStoryTourist</h1>

    <div className="grid md:grid-cols-2 gap-6 p-6">
      {tours.map(tour => (
        <div key={tour._id} className="border rounded p-4 shadow">
          {/* <h3 className="font-bold text-lg">{tour.title}</h3> */}
          <h3 className="font-bold text-lg">{tour.TourType}</h3>
          <p>{tour.text}</p>

          <div className="flex flex-wrap gap-2 mt-2">
            {tour.images?.map((img, i) => (
              <img key={i} src={img} alt={`Tour ${i}`} className="h-20 w-20 object-cover rounded" />
            ))}
          </div>


          {/* <div className="flex flex-wrap gap-2 mt-2">
           <img src={img.
        touristImage} alt="" />
          </div> */}

          <div className="flex gap-2 mt-3">
            <Link to={`/edit-storytourist/${tour._id}`} className="btn btn-sm btn-info">Edit</Link>
            <button onClick={() => handleDelete(tour._id)} className="btn btn-sm btn-error">Delete</button>
          </div>
        </div>
      ))}
    </div>
     </div>
  );
};

export default ManageStoryTourist;





//ad29
// import { useQuery } from "@tanstack/react-query";
// import { Link } from "react-router"; 
// import useAxiosSecure from "../../../../hooks/useAxiosSecure";
// import useAuth from "../../../../hooks/useAuth";

// const ManageStoryTourist = () => {
//   const axiosSecure = useAxiosSecure();
//   const { user } = useAuth();

//   const { data: tours = [], refetch } = useQuery({
//     queryKey: ['manage-storytourist', user?.email],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//       return res.data;
//     }
//   });

//   const handleDelete = async (id) => {
//     if (confirm("Delete this story?")) {
//       await axiosSecure.delete(`/tours/${id}`);
//       refetch();
//     }
//   };

//   return (

     
//     <div>
       
//        <h1 className="text-5xl text-orange-400">ManageStoryTourist</h1>

//     <div className="grid md:grid-cols-2 gap-6 p-6">
//       {tours.map(tour => (
//         <div key={tour._id} className="border rounded p-4 shadow">
//           <h3 className="font-bold text-lg">{tour.title}</h3>
//           <p>{tour.text}</p>

//           <div className="flex flex-wrap gap-2 mt-2">
//             {tour.images?.map((img, i) => (
//               <img key={i} src={img} alt={`Tour ${i}`} className="h-20 w-20 object-cover rounded" />
//             ))}
//           </div>

//           <div className="flex gap-2 mt-3">
//             <Link to={`/edit-storytourist/${tour._id}`} className="btn btn-sm btn-info">Edit</Link>
//             <button onClick={() => handleDelete(tour._id)} className="btn btn-sm btn-error">Delete</button>
//           </div>
//         </div>
//       ))}
//     </div>
//      </div>
//   );
// };

// export default ManageStoryTourist;
