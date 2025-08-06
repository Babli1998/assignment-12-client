


//all story

import React from 'react';
import { useQuery } from '@tanstack/react-query';


import { Link, useNavigate } from 'react-router';
import { FacebookShareButton, FacebookIcon } from 'react-share';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import useAuth from '../../../../hooks/useAuth';

const TouristStorySection  = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data: stories = [], isLoading, error } = useQuery({
    queryKey: ['tourist-story'],
    
    queryFn: async () => {
      // const res = await axiosSecure.get('/tours');
      const res = await axiosSecure.get('/story');
      return res.data;
    },
  });

  if (isLoading) return <div className="text-center py-10">Loading stories...</div>;
  if (error) return <div className="text-center py-10 text-red-500">Failed to load stories</div>;


  const handleShareClick = (url) => {

    if (!user?.email) {
      navigate('/login');
    }
    // else react-share will handle share popup
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
        
      <h2 className="text-3xl font-bold mb-8 text-center ">🌟 Tourist Stories</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stories.map(story => (
          <div key={story._id} className="card bg-base-100 shadow-md p-4 flex flex-col justify-between">
            <div>
              {/* <h3 className="text-xl font-semibold mb-2">{story.title}</h3> */}

                    <img src={story.touristImage} alt='' className="w-full h-64 object-cover rounded-lg mb-6" />
              <h3 className="text-xl font-semibold mb-2">{story.touriststory}</h3>
              {/* <p className="text-sm mb-3 line-clamp-3">{story.content || 'No content available.'}</p> */}
              

              <p className="text-xs text-gray-500 mb-3">By: {story.touristName || 'Anonymous'}</p>
            </div>
            <div className="flex items-center justify-between">
              <FacebookShareButton
                url={window.location.origin + `/story/${story._id}`}
                quote={story.title}
                onClick={() => handleShareClick(window.location.origin + `/story/${story._id}`)}
                disabled={!user?.email}
              >
                <FacebookIcon size={32} round />
              </FacebookShareButton>



                 <Link to={`/tourist-story/${stories._id}`}>
                  <button className="btn btn-primary">View Details</button>
                </Link>




            {/* 
             <Link to={`/tourist-story/${story._id}`}> <button
                className="btn btn-sm btn-outline"
                // onClick={() => navigate(`/story/${story._id}`)}
              

                // onClick={() => navigate(`/tourist-story/${stories._id}`)}
                // onClick={() => navigate(`/tourist-story/${stories._id}`)}

                // onClick={() => navigate(`/story?email=${user?.email}`)}
                // {`/viewDetails/${pkg._id}`}

              >
                Details
              </button></Link> */}


              {/* <button
                className="btn btn-sm btn-outline"
                // onClick={() => navigate(`/story/${story._id}`)}
              

                // onClick={() => navigate(`/tourist-story/${stories._id}`)}
                // onClick={() => navigate(`/tourist-story/${stories._id}`)}

                // onClick={() => navigate(`/story?email=${user?.email}`)}
                // {`/viewDetails/${pkg._id}`}

              >
                Details
              </button> */}





            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <button
          className="btn btn-primary"
          onClick={() => navigate('/story')}
        >
          All Stories
        </button>
      </div>
    </div>
  );
};

export default TouristStorySection ;



//level1

// import React from 'react';
// import { useQuery } from '@tanstack/react-query';


// import { Link, useNavigate } from 'react-router';
// import { FacebookShareButton, FacebookIcon } from 'react-share';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import useAuth from '../../../../hooks/useAuth';

// const TouristStorySection  = () => {
//   const axiosSecure = useAxiosSecure();
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   const { data: stories = [], isLoading, error } = useQuery({
//     queryKey: ['tourist-story'],
//     // queryKey: ['tours'],
//     queryFn: async () => {
//       const res = await axiosSecure.get('/tours');
//       // const res = await axiosSecure.get('/story');
//       return res.data;
//     },
//   });

//   if (isLoading) return <div className="text-center py-10">Loading stories...</div>;
//   if (error) return <div className="text-center py-10 text-red-500">Failed to load stories</div>;

//   // const handleShareClick = (url) => {

//   const handleShareClick = (url) => {

//     if (!user?.email) {
//       navigate('/login');
//     }
//     // else react-share will handle share popup
//   };

//   return (
//     <div className="max-w-7xl mx-auto p-6">
        
//       <h2 className="text-3xl font-bold mb-8 text-center">🌟 Tourist Stories</h2>
//       <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {stories.map(story => (
//           <div key={story._id} className="card bg-base-100 shadow-md p-4 flex flex-col justify-between">
//             <div>
//               <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
//               <p className="text-sm mb-3 line-clamp-3">{story.content || 'No content available.'}</p>
//               {/* <p className="text-xs text-gray-500 mb-3">By: {story.authorName || 'Anonymous'}</p> */}
//               <p className="text-xs text-gray-500 mb-3">By: {story.name || 'Anonymous'}</p>
//             </div>
//             <div className="flex items-center justify-between">
//               <FacebookShareButton
//                 url={window.location.origin + `/story/${story._id}`}
//                 quote={story.title}
//                 onClick={() => handleShareClick(window.location.origin + `/story/${story._id}`)}
//                 disabled={!user?.email}
//               >
//                 <FacebookIcon size={32} round />
//               </FacebookShareButton>



//                  <Link to={`/tourist-story/${stories._id}`}>
//                   <button className="btn btn-primary">View Details</button>
//                 </Link>
// {/* 
//              <Link to={`/tourist-story/${story._id}`}> <button
//                 className="btn btn-sm btn-outline"
//                 // onClick={() => navigate(`/story/${story._id}`)}
              

//                 // onClick={() => navigate(`/tourist-story/${stories._id}`)}
//                 // onClick={() => navigate(`/tourist-story/${stories._id}`)}

//                 // onClick={() => navigate(`/story?email=${user?.email}`)}
//                 // {`/viewDetails/${pkg._id}`}

//               >
//                 Details
//               </button></Link> */}


//               {/* <button
//                 className="btn btn-sm btn-outline"
//                 // onClick={() => navigate(`/story/${story._id}`)}
              

//                 // onClick={() => navigate(`/tourist-story/${stories._id}`)}
//                 // onClick={() => navigate(`/tourist-story/${stories._id}`)}

//                 // onClick={() => navigate(`/story?email=${user?.email}`)}
//                 // {`/viewDetails/${pkg._id}`}

//               >
//                 Details
//               </button> */}

//             </div>
//           </div>
//         ))}
//       </div>
//       <div className="text-center mt-8">
//         <button
//           className="btn btn-primary"
//           onClick={() => navigate('/story')}
//         >
//           All Stories
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TouristStorySection ;


// import React from 'react';
// import { useQuery } from '@tanstack/react-query';


// import { useNavigate } from 'react-router';
// import { FacebookShareButton, FacebookIcon } from 'react-share';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import useAuth from '../../../../hooks/useAuth';

// const TouristStorySection  = () => {
//   const axiosSecure = useAxiosSecure();
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   const { data: stories = [], isLoading, error } = useQuery({
//     queryKey: ['story'],
//     queryFn: async () => {
//       const res = await axiosSecure.get('/story');
//       return res.data;
//     },
//   });

//   if (isLoading) return <div className="text-center py-10">Loading stories...</div>;
//   if (error) return <div className="text-center py-10 text-red-500">Failed to load stories</div>;

//   const handleShareClick = (url) => {
//     if (!user?.email) {
//       navigate('/login');
//     }
//     // else react-share will handle share popup
//   };

//   return (
//     <div className="max-w-7xl mx-auto p-6">
        
//       <h2 className="text-3xl font-bold mb-8 text-center">🌟 Tourist Stories</h2>
//       <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {stories.map(story => (
//           <div key={story._id} className="card bg-base-100 shadow-md p-4 flex flex-col justify-between">
//             <div>
//               <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
//               <p className="text-sm mb-3 line-clamp-3">{story.content || 'No content available.'}</p>
//               <p className="text-xs text-gray-500 mb-3">By: {story.authorName || 'Anonymous'}</p>
//             </div>
//             <div className="flex items-center justify-between">
//               <FacebookShareButton
//                 url={window.location.origin + `/story/${story._id}`}
//                 quote={story.title}
//                 onClick={() => handleShareClick(window.location.origin + `/story/${story._id}`)}
//                 disabled={!user?.email}
//               >
//                 <FacebookIcon size={32} round />
//               </FacebookShareButton>

//               <button
//                 className="btn btn-sm btn-outline"
//                 onClick={() => navigate(`/story/${story._id}`)}
//               >
//                 Details
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//       <div className="text-center mt-8">
//         <button
//           className="btn btn-primary"
//           onClick={() => navigate('/story')}
//         >
//           All Stories
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TouristStorySection ;









// import React from 'react';

// const TouristStorySection = () => {
//     return (
//         <div>
            
//         </div>
//     );
// };

// export default TouristStorySection;