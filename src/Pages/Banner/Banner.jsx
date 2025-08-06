








import React from "react";
import { motion } from "framer-motion";

const Banner = () => {
  return (
    <motion.section
      className="text-gray-800 dark:text-gray-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container flex flex-col justify-center p-6 mx-auto sm:py-12 lg:py-24 lg:flex-row lg:justify-between">
        <div className="flex flex-col justify-center p-6 text-center rounded-sm lg:max-w-md xl:max-w-lg lg:text-left">
          <motion.h1
            className="text-5xl font-bold leading-none sm:text-6xl"
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.2 }}
          >
    Start Travelling 
            {/* <span className="text-pink-600 text-pink-400">News.</span> */}
            
            <span className=" text-lime-400">with Beautiful Places.</span>
            {/* <span className="text-violet-600 dark:text-violet-400">We're a family.</span> */}
          </motion.h1>

          <motion.p
            className="mt-6 mb-8 text-lg sm:mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
           "Passport Ready?
            <br className="hidden md:inline lg:hidden" />
        Cholo Beriye Pori!"
          </motion.p>

          <motion.div
            className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <a
              rel="noopener noreferrer"
              href="/register"
              // className="px-8 py-3 text-lg font-semibold rounded bg-pink-600 text-white hover:bg-violet-700 transition-colors"
              className="px-8 py-3 text-lg font-semibold rounded bg-lime-600 text-white hover:bg-violet-700 transition-colors"

              // className="px-8 py-3 text-lg font-semibold rounded bg-orange-400 text-white hover:bg-violet-700 transition-colors"
            >
              Get Started
            </a>
            <a
              rel="noopener noreferrer"
              href="/features"
              className="px-8 py-3 text-lg font-semibold border rounded border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              Learn More
            </a>
          </motion.div>
        </div>

        <motion.div
          className="flex items-center justify-center p-6 mt-8 lg:mt-0 h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <img
            // src="https://i.ibb.co/mZqFS21/devta.jpg"

            src="https://i.ibb.co/fzmGRXqC/im11.jpg"

            alt="Job application tracking dashboard"
            className="object-contain h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128"
          />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Banner;










// import React from 'react';
// import BookingCongrats from '../../Component/Challenge/BookingCongrats';

// const Banner = () => {
//     return (
//         <div>
//          {/* <div className="hero bg-base-200 min-h-screen"> */}
      

//         <div className="container flex flex-col justify-center p-6 mx-auto sm:py-12 lg:py-24 lg:flex-row lg:justify-between">
//   <div className="hero-content flex-col lg:flex-row-reverse">
//     {/* <img
//       src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
//       className="max-w-sm rounded-lg shadow-2xl"
//     /> */}
//     <div>
//       <h1 className="text-5xl font-bold">Tour News!</h1>
      
//       <p className="py-6">
//         Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
//         quasi. In deleniti eaque aut repudiandae et a id nisi.
//       </p>
//       <button className="btn btn-primary">Get Started</button>
//     </div>
//   </div>
// </div>

//         </div>
//     );
// };

// export default Banner;