

//2

import React from "react";

const tourDays = [
  {
    day: 1,
    title: "Arrival and City Tour",
    description:
      "Arrive at the destination and settle in your hotel. In the afternoon, explore the historic city center, visit museums and famous landmarks.",
  },
  {
    day: 2,
    title: "Mountain Hiking Adventure",
    description:
      "Early morning hike to the nearby mountains. Enjoy panoramic views, local flora, and a picnic lunch amidst nature.",
  },
  {
    day: 3,
    title: "Cultural Exploration",
    description:
      "Visit local villages and markets. Experience traditional crafts, music, and sample authentic regional cuisine.",
  },
  {
    day: 4,
    title: "Relaxation and Departure",
    description:
      "Free morning to relax or visit a spa. Checkout from the hotel and depart back home with wonderful memories.",
  },
];

const TourPlanTimeline = () => {
  return (
    <section className="max-w-3xl mx-auto p-6 mt-10">
      <h2 className="text-4xl font-bold text-center text-blue-700 mb-10">
        Tour Plan Timeline
      </h2>

      <div className="relative border-l-4 border-purple-400 ml-6">
        {tourDays.map(({ day, title, description }, index) => (
          <div key={day} className="mb-10 ml-6 relative">
            {/* Circle */}
            <span className="absolute -left-8 top-2 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold shadow-lg">
              {day}
            </span>

            {/* Content Box */}
            <div
              className={`p-4 bg-purple-100 rounded-lg shadow-md
                hover:bg-purple-200 transition-colors duration-300
                ${index % 2 === 0 ? "md:ml-10" : "md:ml-20"}`}
            >
              <h3 className="text-xl font-semibold text-purple-800">{title}</h3>
              <p className="mt-2 text-gray-700">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TourPlanTimeline;






//1

// import React from "react";

// const tourDays = [
//   {
//     day: 1,
//     title: "Arrival and City Tour",
//     description:
//       "Arrive at the destination and settle in your hotel. In the afternoon, explore the historic city center, visit museums and famous landmarks.",
//   },
//   {
//     day: 2,
//     title: "Mountain Hiking Adventure",
//     description:
//       "Early morning hike to the nearby mountains. Enjoy panoramic views, local flora, and a picnic lunch amidst nature.",
//   },
//   {
//     day: 3,
//     title: "Cultural Exploration",
//     description:
//       "Visit local villages and markets. Experience traditional crafts, music, and sample authentic regional cuisine.",
//   },
//   {
//     day: 4,
//     title: "Relaxation and Departure",
//     description:
//       "Free morning to relax or visit a spa. Checkout from the hotel and depart back home with wonderful memories.",
//   },
// ];

// const TourPlan = () => {
//   return (
//     <section className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
//       <h2 className="text-3xl font-semibold mb-6 text-center text-indigo-700">
//         Tour Plan Overview
//       </h2>

//       <div className="space-y-6">
//         {tourDays.map(({ day, title, description }) => (
//           <div
//             key={day}
//             className="flex flex-col md:flex-row md:items-center bg-indigo-50 p-5 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300"
//           >
//             <div className="flex-shrink-0 w-14 h-14 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xl font-bold mr-5 mb-3 md:mb-0">
//               Day {day}
//             </div>
//             <div>
//               <h3 className="text-xl font-bold text-indigo-900">{title}</h3>
//               <p className="mt-2 text-gray-700">{description}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default TourPlan;
