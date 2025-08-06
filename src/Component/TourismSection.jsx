






// {"_id":"64a6e5b210","objectId":"OBJ010","id":"PKG010","packageid":"PKG-BARISAL-2025","guideid":"GUIDE-909","packageName":"Backwaters of Barisal","email":"watertour@example.com","touristemail":"sumaiya.ferry@gmail.com","touriststory":"Floating through the canals was serene.","touristname":"Sumaiya Akter","tourDate":"2025-12-10","tourPrice":{"$numberInt":"125"},"status":"Confirmed","guidespeciality":"River and Canal Life","tourGuideName":"Jahirul Islam","guideemail":"jahirul.guide@example.com","guidedescription":"Ferry guide and local water expert.","guidestory":"Barisal flows in my blood.","photo":"https://example.com/images/guide-jahirul.jpg","image":"https://example.com/images/tour-barisal.jpg","tourType":"Relaxing","tripTitle":"2-Day Barisal Canal Trip","contactPhone":"+8801888665544","ratingScore":{"$numberDouble":"4.6"}}







//nai





import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
import useNavigate from"react-router"
import { FacebookShareButton } from "react-share";
import { AuthContext } from "../contexts/AuthContext"; // You must define this

import "react-tabs/style/react-tabs.css";

const TourismSection = () => {
  const [packages, setPackages] = useState([]);
  const [guides, setGuides] = useState([]);
  const [stories, setStories] = useState([]);
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetch("/packages/random")
      .then((res) => res.json())
      .then(setPackages);

    fetch("/guides/random")
      .then((res) => res.json())
      .then(setGuides);

    fetch("/stories/random")
      .then((res) => res.json())
      .then(setStories);
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center text-secondary mb-6">
        Tourism and Travel Guide
      </h1>

      {/* Tabs Section */}
      <Tabs>
        <TabList>
          <Tab>🌍 Our Packages</Tab>
          <Tab>🧭 Meet Our Tour Guides</Tab>
        </TabList>

        {/* Packages Tab */}
        <TabPanel>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {packages.map((pkg) => (
              <div key={pkg._id} className="card bg-base-100 shadow">
                <figure>
                  <img src={pkg.image} alt={pkg.title} className="h-48 w-full object-cover" />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{pkg.title}</h2>
                  <p className="text-sm text-gray-500">{pkg.type}</p>
                  <p className="text-lg font-semibold text-primary">${pkg.price}</p>
                  <div className="card-actions justify-end">
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => navigate(`/package/${pkg._id}`)}
                    >
                      View Package
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabPanel>

        {/* Tour Guides Tab */}
        <TabPanel>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 mt-6">
            {guides.map((guide) => (
              <div key={guide._id} className="card bg-base-100 shadow">
                <figure>
                  <img src={guide.photo} alt={guide.name} className="h-48 w-full object-cover" />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{guide.name}</h2>
                  <p className="text-sm text-gray-500">{guide.experience} years experience</p>
                  <p className="text-sm">{guide.language}</p>
                  <div className="card-actions justify-end">
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => navigate(`/guide/${guide._id}`)}
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabPanel>
      </Tabs>

      {/* Tourist Story Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-4 text-center">📖 Tourist Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stories.map((story) => (
            <div key={story._id} className="card bg-base-100 shadow">
              <div className="card-body">
                <h3 className="text-lg font-semibold">{story.title}</h3>
                <p className="text-sm text-gray-500 mb-2">
                  by {story.userName}
                </p>
                <p className="text-sm">{story.description.slice(0, 100)}...</p>
                <div className="card-actions justify-between items-center mt-3">
                  {user ? (
                    <FacebookShareButton
                      url={window.location.href}
                      quote={story.title}
                      className="btn btn-outline btn-sm"
                    >
                      Share on Facebook
                    </FacebookShareButton>
                  ) : (
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => navigate("/login")}
                    >
                      Login to Share
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-6">
          <button
            className="btn btn-primary"
            onClick={() => navigate("/all-stories")}
          >
            All Stories
          </button>
        </div>
      </div>
    </div>
  );
};

export default TourismSection;





//backend

// // Get 3 random packages
// router.get('/random', async (req, res) => {
//   try {
//     const randomPackages = await Package.aggregate([{ $sample: { size: 3 } }]);
//     res.json(randomPackages);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching random packages" });
//   }
// });
// Controller: /api/guides/random

// js
// Copy code
// // Get 6 random tour guides
// router.get('/random', async (req, res) => {
//   try {
//     const randomGuides = await TourGuide.aggregate([{ $sample: { size: 6 } }]);
//     res.json(randomGuides);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching random guides" });
//   }
// });
// Controller: /api/stories/random

// js
// Copy code
// // Get 4 random stories
// router.get('/random', async (req, res) => {
//   try {
//     const stories = await Story.aggregate([{ $sample: { size: 4 } }]);
//     res.json(stories);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching random stories" });
//   }
// });






// //1
// import { useEffect, useState, useContext } from "react";
// import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
// import "react-tabs/style/react-tabs.css";
// import { Link } from "react-router-dom";
// import axios from "axios";

// function TravelGuideSection() {
//   const [packages, setPackages] = useState([]);
//   const [tourGuides, setTourGuides] = useState([]);

//   useEffect(() => {
//     // Fetch 3 random packages
//     axios.get("/api/packages/random")
//       .then(res => setPackages(res.data))
//       .catch(err => console.error(err));

//     // Fetch 6 random tour guides
//     axios.get("/api/tour-guides/random")
//       .then(res => setTourGuides(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-8">
//       <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">
//         Tourism and Travel Guide
//       </h2>
//       <Tabs>
//         <TabList>
//           <Tab>Our Packages</Tab>
//           <Tab>Meet Our Tour Guides</Tab>
//         </TabList>

//         {/* Our Packages Tab */}
//         <TabPanel>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
//             {packages.map((pkg) => (
//               <div key={pkg._id} className="border rounded-lg overflow-hidden shadow-md">
//                 <img
//                   src={pkg.image}
//                   alt={pkg.title}
//                   className="w-full h-48 object-cover"
//                 />
//                 <div className="p-4">
//                   <h3 className="text-xl font-semibold text-gray-800">{pkg.title}</h3>
//                   <p className="text-sm text-gray-500 mb-1">Type: {pkg.tourType}</p>
//                   <p className="text-lg font-bold text-green-600 mb-2">${pkg.price}</p>
//                   <Link to={`/package/${pkg._id}`}>
//                     <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
//                       View Package
//                     </button>
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </TabPanel>

//         {/* Tour Guides Tab */}
//         <TabPanel>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
//             {tourGuides.map((guide) => (
//               <div key={guide._id} className="border rounded-lg shadow-md overflow-hidden">
//                 <img
//                   src={guide.photo}
//                   alt={guide.name}
//                   className="w-full h-48 object-cover"
//                 />
//                 <div className="p-4">
//                   <h3 className="text-xl font-semibold text-gray-800">{guide.name}</h3>
//                   <p className="text-sm text-gray-600 mb-2">Experience: {guide.experience} years</p>
//                   <p className="text-sm text-gray-500 mb-2">{guide.language} speaker</p>
//                   <Link to={`/tour-guide/${guide._id}`}>
//                     <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">
//                       View Profile
//                     </button>
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </TabPanel>
//       </Tabs>
//     </div>
//   );
// }

// export default TravelGuideSection;



// // backen
// // Get 3 random packages
// app.get("/api/packages/random", async (req, res) => {
//   const data = await Package.aggregate([{ $sample: { size: 3 } }]);
//   res.send(data);
// });

// // Get 6 random tour guides
// app.get("/api/tour-guides/random", async (req, res) => {
//   const data = await TourGuide.aggregate([{ $sample: { size: 6 } }]);
//   res.send(data);
// });



// //2

// import { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import { FacebookShareButton, FacebookIcon } from "react-share";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../../providers/AuthProvider"; // Adjust if needed
// import { Link } from "react-router-dom";

// function TouristStorySection() {
//   const [stories, setStories] = useState([]);
//   const { user } = useContext(AuthContext);
//   const navigate = useNavigate();

//   useEffect(() => {
//     axios.get("/api/stories/random")
//       .then((res) => setStories(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   const handleShare = (url) => {
//     if (!user) {
//       navigate("/login");
//     }
//   };

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-10">
//       <h2 className="text-3xl font-bold text-center mb-6 text-purple-700">
//         Tourist Stories
//       </h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {stories.map((story) => (
//           <div key={story._id} className="border shadow-md rounded-lg p-4 bg-white">
//             <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
//             <p className="text-sm text-gray-600 mb-2">
//               by <span className="font-medium">{story.userName}</span>
//             </p>
//             <p className="text-gray-700 text-sm mb-3">{story.description.slice(0, 100)}...</p>

//             <div className="flex items-center justify-between mt-4">
//               {user ? (
//                 <FacebookShareButton
//                   url={window.location.href}
//                   quote={story.title}
//                 >
//                   <FacebookIcon size={32} round />
//                 </FacebookShareButton>
//               ) : (
//                 <button
//                   className="bg-blue-600 text-white px-3 py-1 text-sm rounded hover:bg-blue-700"
//                   onClick={handleShare}
//                 >
//                   Share
//                 </button>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="text-center mt-8">
//         <Link to="/all-stories">
//           <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded">
//             View All Stories
//           </button>
//         </Link>
//       </div>
//     </div>
//   );
// }

// export default TouristStorySection;

// //backend
// // GET /api/stories/random
// app.get("/api/stories/random", async (req, res) => {
//   const data = await Story.aggregate([{ $sample: { size: 4 } }]);
//   res.send(data);
// });


// //3
// import { useEffect, useState } from "react";
// import axios from "axios";

// const AllStoriesPage = () => {
//   const [stories, setStories] = useState([]);

//   useEffect(() => {
//     axios
//       .get("/api/stories") // fetch all stories
//       .then((res) => setStories(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-12">
//       <h2 className="text-4xl font-bold text-center text-secondary mb-8">
//         All Tourist Stories
//       </h2>

//       {stories.length === 0 ? (
//         <p className="text-center text-gray-500">No stories found.</p>
//       ) : (
//         <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//           {stories.map((story) => (
//             <div
//               key={story._id}
//               className="card bg-base-100 shadow-md border border-gray-200"
//             >
//               <div className="card-body">
//                 <h3 className="card-title text-lg text-primary">{story.title}</h3>
//                 <p className="text-sm text-gray-500 mb-2">
//                   by <span className="font-medium">{story.userName}</span>
//                 </p>
//                 <p className="text-sm text-gray-700">
//                   {story.description.length > 150
//                     ? story.description.slice(0, 150) + "..."
//                     : story.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AllStoriesPage;

// // Get ALL stories
// router.get("/", async (req, res) => {
//   try {
//     const stories = await Story.find().sort({ createdAt: -1 });
//     res.json(stories);
//   } catch (error) {
//     res.status(500).json({ error: "Failed to fetch stories" });
//   }
// });




// //final

// // TourismSection.jsx
// import { useEffect, useState, useContext } from "react";
// import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
// import { useNavigate } from "react-router-dom";
// import { FacebookShareButton } from "react-share";
// import { AuthContext } from "../contexts/AuthContext"; // Define your context

// import "react-tabs/style/react-tabs.css";

// const TourismSection = () => {
//   const [packages, setPackages] = useState([]);
//   const [guides, setGuides] = useState([]);
//   const [stories, setStories] = useState([]);
//   const { user } = useContext(AuthContext);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetch("/api/packages/random").then(res => res.json()).then(setPackages);
//     fetch("/api/guides/random").then(res => res.json()).then(setGuides);
//     fetch("/api/stories/random").then(res => res.json()).then(setStories);
//   }, []);

//   return (
//     <div className="max-w-7xl mx-auto p-6">
//       <h1 className="text-3xl font-bold text-center text-secondary mb-8">🌍 Tourism & Travel Guide</h1>

//       {/* Tabs */}
//       <Tabs>
//         <TabList>
//           <Tab>Our Packages</Tab>
//           <Tab>Meet Our Tour Guides</Tab>
//         </TabList>

//         {/* --- Packages Tab --- */}
//         <TabPanel>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
//             {packages.map(pkg => (
//               <div key={pkg._id} className="card bg-base-100 shadow-md hover:shadow-xl transition">
//                 <figure>
//                   <img src={pkg.image} alt={pkg.title} className="h-48 w-full object-cover" />
//                 </figure>
//                 <div className="card-body">
//                   <h2 className="card-title">{pkg.title}</h2>
//                   <p className="text-sm text-gray-500">{pkg.type}</p>
//                   <p className="text-primary font-bold">${pkg.price}</p>
//                   <div className="card-actions justify-end">
//                     <button
//                       className="btn btn-outline btn-sm"
//                       onClick={() => navigate(`/package/${pkg._id}`)}
//                     >
//                       View Package
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </TabPanel>

//         {/* --- Guides Tab --- */}
//         <TabPanel>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
//             {guides.map(guide => (
//               <div key={guide._id} className="card bg-base-100 shadow-md hover:shadow-xl transition">
//                 <figure>
//                   <img src={guide.photo} alt={guide.name} className="h-48 w-full object-cover" />
//                 </figure>
//                 <div className="card-body">
//                   <h2 className="card-title">{guide.name}</h2>
//                   <p>{guide.language}</p>
//                   <p className="text-sm text-gray-500">{guide.experience} years experience</p>
//                   <div className="card-actions justify-end">
//                     <button
//                       className="btn btn-outline btn-sm"
//                       onClick={() => navigate(`/guide/${guide._id}`)}
//                     >
//                       Details
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </TabPanel>
//       </Tabs>

//       {/* --- Tourist Stories --- */}
//       <div className="mt-16">
//         <h2 className="text-2xl font-bold mb-4 text-center">📖 Tourist Stories</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {stories.map(story => (
//             <div key={story._id} className="card bg-base-100 shadow-md">
//               <div className="card-body">
//                 <h3 className="text-lg font-semibold">{story.title}</h3>
//                 <p className="text-sm text-gray-500">by {story.userName}</p>
//                 <p className="text-sm">{story.description?.slice(0, 100)}...</p>
//                 <div className="mt-3 flex justify-between items-center">
//                   {user ? (
//                     <FacebookShareButton
//                       url={window.location.href}
//                       quote={story.title}
//                       className="btn btn-outline btn-sm"
//                     >
//                       Share
//                     </FacebookShareButton>
//                   ) : (
//                     <button
//                       className="btn btn-outline btn-sm"
//                       onClick={() => navigate("/login")}
//                     >
//                       Login to Share
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//         <div className="text-center mt-6">
//           <button
//             className="btn btn-primary"
//             onClick={() => navigate("/all-stories")}
//           >
//             All Stories
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TourismSection;
