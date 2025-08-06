// import React from "react";

// const GallerySection = () => {
//   const images = [
//     "https://images.unsplash.com/photo-1583241801940-3168d6327243",
//     "https://images.unsplash.com/photo-1526481280690-56187f3b6b27",
//     "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
//     "https://images.unsplash.com/photo-1582719478176-c91a0cfd9d1b",
//     "https://images.unsplash.com/photo-1606760723715-2d22f1c1a21c",
//     "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
//   ];

//   return (
//     <section className="bg-gray-50 py-16 px-4 md:px-10 lg:px-20">
//       <div className="max-w-7xl mx-auto text-center mb-12">
//         <h2 className="text-4xl font-bold text-purple-700 mb-4">Explore the Journey</h2>
//         <p className="text-gray-600 text-lg max-w-2xl mx-auto">
//           Discover the breathtaking beauty of each destination through our curated tour gallery. Every place has its own story.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {images.map((img, idx) => (
//           <div
//             key={idx}
//             className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300"
//           >
//             <img
//               src={img}
//               alt={`Tour destination ${idx + 1}`}
//               className="w-full h-64 object-cover"
//             />
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default GallerySection;











// import React from "react";

// const GallerySection = () => {
//   const images = [
//     "https://images.unsplash.com/photo-1583241801940-3168d6327243",
//     "https://images.unsplash.com/photo-1526481280690-56187f3b6b27",
//     "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
//     "https://images.unsplash.com/photo-1582719478176-c91a0cfd9d1b",
//     "https://images.unsplash.com/photo-1606760723715-2d22f1c1a21c",
//     "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
//   ];

//   return (
//     <section className="bg-gradient-to-br from-purple-50 via-white to-pink-50 py-20 px-6 md:px-12 lg:px-24">
//       <div className="max-w-7xl mx-auto text-center mb-16">
//         <h2 className="text-5xl font-extrabold text-purple-800 mb-4">Explore the Journey</h2>
//         <p className="text-gray-700 text-lg max-w-2xl mx-auto">
//           Discover the breathtaking beauty of each destination through our curated tour gallery. Every place has its own story.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//         {images.map((img, idx) => (
//           <div
//             key={idx}
//             className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition duration-500"
//           >
//             <img
//               src={img}
//               alt={`Tour destination ${idx + 1}`}
//               className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
//             <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition duration-500">
//               <h3 className="text-lg font-semibold">Destination {idx + 1}</h3>
//               <p className="text-sm">Click to explore more</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default GallerySection;



// import React from "react";

// const GallerySection = () => {
//   const images = [
//     "https://images.unsplash.com/photo-1583241801940-3168d6327243",
//     "https://images.unsplash.com/photo-1526481280690-56187f3b6b27",
//     "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
//     "https://images.unsplash.com/photo-1582719478176-c91a0cfd9d1b",
//     "https://images.unsplash.com/photo-1606760723715-2d22f1c1a21c",
//     "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
//   ];

//   return (
//     <section className="bg-gradient-to-br from-purple-100 via-white to-pink-100 py-20 px-6 md:px-12 lg:px-24">
//       <div className="max-w-7xl mx-auto text-center mb-16">
//         <h2 className="text-5xl font-extrabold text-purple-800 mb-4">Explore the Journey</h2>
//         <p className="text-gray-700 text-lg max-w-2xl mx-auto">
//           Discover the breathtaking beauty of each destination through our curated tour gallery. Every place has its own story.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//         {images.map((img, idx) => (
//           <div
//             key={idx}
//             className="relative overflow-hidden rounded-2xl border border-white/30 shadow-lg backdrop-blur-lg bg-white/20 group transition transform hover:scale-105 duration-300"
//           >
//             <img
//               src={img}
//               alt={`Destination ${idx + 1}`}
//               className="w-full h-64 object-cover"
//             />

//             {/* Gradient Overlay on Hover */}
//             <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
//               <div className="text-center text-white">
//                 <h3 className="text-xl font-bold">Destination {idx + 1}</h3>
//                 <p className="text-sm">Click to explore more</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default GallerySection;




import React from "react";

const GallerySection = () => {
  const images = [
    "https://i.ibb.co/DPdjfR40/trav9.jpg",
    "https://i.ibb.co/hxxynJMZ/trav2.jpg",
    "https://i.ibb.co/VWzdhSDP/home.jpg",
    "https://i.ibb.co/tpgxyQSt/river.jpg ",
    "https://i.ibb.co/15yD2sc/im6.jpg",
    "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
  ];

  return (
    <section className="bg-gradient-to-r from-pink-100 via-purple-50 to-blue-100 py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-5xl font-extrabold text-cyan-500 mb-4">Wonder the World</h2>
        <p className="text-gray-700 text-lg max-w-2xl mx-auto">
          Journey through enchanting destinations. Each moment tells a story worth remembering.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-xl shadow-xl bg-white transform transition duration-500 hover:-translate-y-2 border border-transparent hover:border-purple-500 hover:shadow-purple-300"
          >
            <img
              src={img}
              alt={`Gallery ${idx + 1}`}
              className="w-full h-64 object-cover rounded-xl"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-4 py-3 text-white opacity-0 group-hover:opacity-100 transition duration-300">
              <h3 className="text-lg font-semibold">Destination {idx + 1}</h3>
              <p className="text-sm">Adventure Awaits</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
